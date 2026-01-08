import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
    Dimensions,
    Linking,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import Animated, { FadeInUp } from 'react-native-reanimated';
import CategoryOptionsModal from '../../components/ui/CategoryOptionsModal';
import CreateCategoryModal from '../../components/ui/CreateCategoryModal';
import CustomAlert, { AlertButton } from '../../components/ui/CustomAlert';
import { GlassView } from '../../components/ui/GlassView';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { categoryService } from '../../services/categoryService';
import { clientService } from '../../services/clientService';
import { paymentTrackingService } from '../../services/paymentTrackingService';
import { ClientCategory } from '../../types/category';
import { formatMonthYear, getCurrentMonthYear } from '../../types/paymentTracking';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

interface Client {
  id: string;
  name: string;
  phone?: string;
  notes?: string;
  active: boolean;
  has_paid?: boolean; // Status płatności w bieżącym miesiącu
}

export default function ClientsScreen({ navigation }: any) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const { colors, isDark } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [clients, setClients] = useState<Client[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // State dla kategorii
  const [categories, setCategories] = useState<ClientCategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [clientCategoryIds, setClientCategoryIds] = useState<Map<string, string[]>>(new Map());

  // Modals
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showOptionsModal, setShowOptionsModal] = useState(false);
  const [showClientPicker, setShowClientPicker] = useState(false);
  const [selectedCategoryForAction, setSelectedCategoryForAction] = useState<ClientCategory | null>(null);
  const [editingCategory, setEditingCategory] = useState<ClientCategory | null>(null);
  const [parentForSubcategory, setParentForSubcategory] = useState<ClientCategory | null>(null);

  // Custom Alert state
  const [alertConfig, setAlertConfig] = useState<{
    visible: boolean;
    title: string;
    message: string;
    buttons?: AlertButton[];
  }>({
    visible: false,
    title: '',
    message: '',
  });

  const hideAlert = useCallback(() => {
    setAlertConfig(prev => ({ ...prev, visible: false }));
  }, []);

  const showAlert = useCallback((title: string, message: string, buttons?: AlertButton[]) => {
    const processedButtons = buttons?.map(btn => ({
      ...btn,
      onPress: () => {
        if (btn.onPress) btn.onPress();
        hideAlert();
      }
    })) || [{ text: 'OK', style: 'default', onPress: () => hideAlert() }];

    setAlertConfig({
      visible: true,
      title,
      message,
      buttons: processedButtons,
    });
  }, [hideAlert]);

  const fetchClients = useCallback(async () => {
    if (!user) return;
    const data = await clientService.getClients(user.id);
    
    // Pobierz kategorie i status płatności dla każdego klienta
    const categoryMap = new Map<string, string[]>();
    const clientsWithPaymentStatus = await Promise.all(
      data.map(async (client) => {
        // Kategorie
        const categoryIds = await categoryService.getClientCategoryIds(client.id);
        categoryMap.set(client.id, categoryIds);
        
        // Status płatności
        const { has_paid } = await paymentTrackingService.getClientPaymentStatus(client.id);
        
        return {
          ...client,
          has_paid,
        };
      })
    );
    
    setClients(clientsWithPaymentStatus);
    setClientCategoryIds(categoryMap);
  }, [user]);

  const fetchCategories = useCallback(async () => {
    if (!user) return;
    // Pobierz WSZYSTKIE kategorie (główne + podkategorie)
    const { data } = await categoryService.getAllCategories(user.id);
    if (data) {
      // Grupuj po głównych kategoriach
      const mainCats = data.filter(cat => !cat.parent_category_id);
      const subCats = data.filter(cat => cat.parent_category_id);
      
      // Dodaj podkategorie do głównych kategorii
      mainCats.forEach(main => {
        main.subcategories = subCats.filter(sub => sub.parent_category_id === main.id);
      });
      
      setCategories(mainCats);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchClients();
      fetchCategories();
    }
  }, [user, fetchClients, fetchCategories]);

  useFocusEffect(
    useCallback(() => {
      if (user) {
        fetchClients();
        fetchCategories();
      }
    }, [user, fetchClients, fetchCategories])
  );

    const handleCall = (phone?: string) => {
    if (!phone) {
      showAlert(t('clients.noPhoneAlertTitle'), t('clients.noPhoneAlertMessage'));
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Linking.openURL(`tel:${phone}`);
  };

  // ===== KATEGORIE =====

  const handleCreateCategory = async (data: {
    name: string;
    location?: string;
    icon: string;
    color: string;
  }) => {
    if (!user) return;

    const { error } = await categoryService.createCategory({
      coach_id: user.id,
      name: data.name,
      location: data.location,
      parent_category_id: parentForSubcategory?.id,
      icon: data.icon,
      color: data.color,
    });

    if (error) {
      showAlert(t('category.createError'), t('category.createError'));
    } else {
      showAlert(t('category.createSuccess'), t('category.createSuccess'));
      fetchCategories();
      setParentForSubcategory(null);
    }
  };

  const handleEditCategory = async (data: {
    name: string;
    location?: string;
    icon: string;
    color: string;
  }) => {
    if (!editingCategory) return;

    const { error } = await categoryService.updateCategory(editingCategory.id, data);

    if (error) {
      showAlert(t('category.updateError'), t('category.updateError'));
    } else {
      showAlert(t('category.updateSuccess'), t('category.updateSuccess'));
      fetchCategories();
      setEditingCategory(null);
    }
  };

  const handleDeleteCategory = () => {
    if (!selectedCategoryForAction) return;

    showAlert(
      t('category.deleteTitle'),
      t('category.deleteConfirm').replace('{0}', selectedCategoryForAction.name),
      [
        { text: 'Cancel', style: 'cancel' }, 
        {
          text: t('category.deleteTitle'),
          style: 'destructive',
          onPress: async () => {
            const { error } = await categoryService.deleteCategory(selectedCategoryForAction.id);
            if (error) {
              showAlert(t('category.deleteError'), t('category.deleteError'));
            } else {
              showAlert(t('category.deleteSuccess'), t('category.deleteSuccess'));
              fetchCategories();
              setShowOptionsModal(false);
              setSelectedCategoryForAction(null);
              if (selectedCategory === selectedCategoryForAction.id) {
                setSelectedCategory(null);
              }
            }
          },
        },
      ]
    );
  };

  const handleToggleClientCategory = async (clientId: string, categoryId: string) => {
    const { error } = await categoryService.toggleClientCategory(clientId, categoryId);
    if (error) {
      showAlert('Error', 'Nie udało się zaktualizować');
    } else {
      fetchClients();
      fetchCategories();
    }
  };

  // ===== PŁATNOŚCI =====

  const handleTogglePaymentStatus = async (client: Client) => {
    if (!user) return;
    
    const { year, month } = getCurrentMonthYear();
    const currentStatus = client.has_paid || false;
    const newStatus = !currentStatus;
    
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    showAlert(
      t('payment.markConfirmTitle'),
      t('payment.markConfirmMessage')
        .replace('{0}', client.name)
        .replace('{1}', newStatus ? t('payment.statusPaid') : t('payment.statusUnpaid'))
        .replace('{2}', formatMonthYear(year, month)),
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: t('payment.confirm'),
          onPress: async () => {
            const { error } = await paymentTrackingService.toggleClientPaymentStatus(
              user.id,
              client.id,
              currentStatus
            );
            
            if (error) {
              showAlert(t('payment.updateError'), t('payment.updateError'));
            } else {
              showAlert(t('payment.updateSuccess'), t('payment.updateSuccess')
                .replace('{0}', client.name)
                .replace('{1}', newStatus ? t('payment.statusPaid') : t('payment.statusUnpaid')));
              fetchClients(); // Odśwież listę
            }
          },
        },
      ]
    );
  };

  // Filtruj klientów
  const filteredClients = clients.filter((client) => {
    // Filtr wyszukiwania
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      const matchesSearch =
        client.name.toLowerCase().includes(query) ||
        (client.phone && client.phone.includes(query));
      if (!matchesSearch) return false;
    }

    // Filtr kategorii
    if (selectedCategory) {
      // Wybrana kategoria - pokaż tylko klientów z tej kategorii
      const clientCategories = clientCategoryIds.get(client.id) || [];
      const isInCategory = clientCategories.includes(selectedCategory);
      return isInCategory;
    }

    // Jeśli nie wybrano kategorii (selectedCategory === null), pokaż wszystkich klientów
    return true;
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t('clients.title')}</Text>
          <Text style={styles.subtitle}>{t('clients.subtitle').replace('{0}', clients.length.toString())}</Text>
        </View>
        <View style={styles.headerButtons}>
          <TouchableOpacity
            style={styles.categoryButton}
            onPress={() => {
              setParentForSubcategory(null);
              setEditingCategory(null);
              setShowCreateModal(true);
            }}
          >
            <Ionicons name="grid-outline" size={24} color={colors.primary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => navigation.navigate('AddClient')}
          >
            <Ionicons name="add" size={28} color={colors.background} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Kategorie - Horizontal Pills */}
      {categories.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesScroll}
          contentContainerStyle={styles.categoriesContent}
        >
          {/* Wszystkie */}
          <TouchableOpacity
            style={[
              styles.categoryChip,
              !selectedCategory && styles.categoryChipSelected,
            ]}
            onPress={() => setSelectedCategory(null)}
            activeOpacity={0.7}
          >
            <Text style={[
              styles.categoryChipText,
              !selectedCategory && styles.categoryChipTextSelected
            ]}>{t('clients.allCategories')}</Text>
            <View style={[
              styles.categoryChipBadge,
              !selectedCategory && styles.categoryChipBadgeSelected
            ]}>
              <Text style={[
                styles.categoryChipBadgeText,
                !selectedCategory && styles.categoryChipBadgeTextSelected
              ]}>{clients.length}</Text>
            </View>
          </TouchableOpacity>

          {/* Kategorie */}
          {categories.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <TouchableOpacity
                key={category.id}
                style={[
                  styles.categoryChip,
                  isSelected && styles.categoryChipSelected,
                ]}
                onPress={() => setSelectedCategory(category.id)}
                onLongPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                  setSelectedCategoryForAction(category);
                  setShowOptionsModal(true);
                }}
                activeOpacity={0.7}
              >
                <Text style={[
                  styles.categoryChipText,
                  isSelected && styles.categoryChipTextSelected
                ]} numberOfLines={1}>
                  {category.name}
                </Text>
                <View style={[
                  styles.categoryChipBadge,
                  isSelected && styles.categoryChipBadgeSelected
                ]}>
                  <Text style={[
                    styles.categoryChipBadgeText,
                    isSelected && styles.categoryChipBadgeTextSelected
                  ]}>{category.client_count || 0}</Text>
                </View>
              </TouchableOpacity>
            );
          })}

          {/* Add Category */}
          <TouchableOpacity
            style={styles.addCategoryChip}
            onPress={() => {
              setParentForSubcategory(null);
              setEditingCategory(null);
              setShowCreateModal(true);
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="add" size={18} color={colors.primary} />
          </TouchableOpacity>
        </ScrollView>
      )}

      {/* Search */}
      <GlassView intensity={30} style={styles.searchContainer}>
        <Ionicons name="search" size={20} color={colors.textSecondary} style={styles.searchIcon} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder={t('clients.searchPlaceholder')}
          placeholderTextColor={colors.textSecondary}
          style={styles.searchInput}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        )}
      </GlassView>

      {/* Podkategorie jako Lista Kafelków (gdy wybrana kategoria główna) */}
      {selectedCategory && (() => {
        const selectedCat = categories.find(c => c.id === selectedCategory);
        const subcategories = selectedCat?.subcategories || [];
        
        if (subcategories.length > 0) {
          return (
            <View style={styles.subcategoriesGrid}>
              <Text style={styles.subcategoriesTitle}>{t('clients.subcategoriesTitle')}</Text>
              {subcategories.map((sub) => (
                <TouchableOpacity
                  key={sub.id}
                  style={[
                    styles.subcategoryCardLarge,
                    { borderLeftColor: sub.color },
                  ]}
                  onPress={() => setSelectedCategory(sub.id)}
                  activeOpacity={0.7}
                >
                  <View style={styles.subcategoryCardContent}>
                    <View style={styles.subcategoryCardInfo}>
                      <Text style={styles.subcategoryCardNameLarge} numberOfLines={2}>
                        {sub.name}
                      </Text>
                      <Text style={styles.subcategoryCardCountLarge}>
                        {sub.client_count || 0} {t('clients.clientCountSuffix')}
                      </Text>
                    </View>
                  </View>
                  
                  <TouchableOpacity
                    style={styles.subcategoryCardOptions}
                    onPress={(e) => {
                      e.stopPropagation();
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setSelectedCategoryForAction(sub);
                      setShowOptionsModal(true);
                    }}
                  >
                    <Ionicons name="ellipsis-vertical" size={20} color="#666" />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </View>
          );
        }
        return null;
      })()}


      {/* Clients Grid */}
      <ScrollView
        style={styles.clientsList}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.clientsGridContent}
      >
        <View style={styles.gridContainer}>
          {filteredClients.length > 0 ? (
            filteredClients.map((client, index) => {
              const renderRightActions = () => (
                <TouchableOpacity 
                  style={styles.swipeAction} 
                  onPress={() => handleCall(client.phone)}
                >
                  <Ionicons name="call" size={24} color={colors.primary} />
                </TouchableOpacity>
              );

              return (
                <Animated.View 
                  key={client.id} 
                  entering={FadeInUp.delay(index * 30).springify()}
                  style={styles.gridItem}
                >
                  <Swipeable renderRightActions={renderRightActions}>
                    <TouchableOpacity
                      style={[
                        styles.clientCardGrid,
                        { borderColor: colors.surfaceGlassBorder }
                      ]}
                      onPress={() => navigation.navigate('ClientDetail', { clientId: client.id })}
                      onLongPress={() => handleTogglePaymentStatus(client)}
                      activeOpacity={0.8}
                    >
                      {/* Status Indicator */}
                      <View style={[
                        styles.statusDotGrid,
                        { backgroundColor: client.active ? colors.success : colors.textTertiary }
                      ]} />

                      {/* Avatar */}
                      <LinearGradient
                        colors={[colors.primary, colors.secondary]}
                        style={styles.clientAvatarGrid}
                      >
                        <Text style={styles.clientAvatarTextGrid}>
                          {client.name.charAt(0).toUpperCase()}
                        </Text>
                      </LinearGradient>

                      {/* Info */}
                      <Text style={styles.clientNameGrid} numberOfLines={1}>
                        {client.name}
                      </Text>
                      
                      <View style={styles.badgeRowGrid}>
                        {client.has_paid ? (
                          <View style={[styles.paidBadgeGrid, { backgroundColor: colors.success + '20' }]}>
                            <Ionicons name="checkmark" size={12} color={colors.success} />
                            <Text style={[styles.badgeTextGrid, { color: colors.success }]}>OPŁACONE</Text>
                          </View>
                        ) : (
                          <View style={[styles.unpaidBadgeGrid, { backgroundColor: colors.destructive + '20' }]}>
                            <Ionicons name="alert" size={12} color={colors.destructive} />
                            <Text style={[styles.badgeTextGrid, { color: colors.destructive }]}>BRAK</Text>
                          </View>
                        )}
                      </View>
                    </TouchableOpacity>
                  </Swipeable>
                </Animated.View>
              );
            })
          ) : (
            <Animated.View entering={FadeInUp.delay(100)} style={styles.emptyState}>
              <Ionicons name="people-outline" size={64} color={colors.textSecondary} />
              <Text style={styles.emptyStateText}>
                {searchQuery || selectedCategory ? t('clients.noClientsFound') : t('clients.noClientsYet')}
              </Text>
              {!searchQuery && !selectedCategory && (
                <TouchableOpacity
                  style={styles.emptyStateButton}
                  onPress={() => navigation.navigate('AddClient')}
                >
                  <Ionicons name="add" size={16} color={colors.background} />
                  <Text style={styles.emptyStateButtonText}>{t('clients.addFirstClient')}</Text>
                </TouchableOpacity>
              )}
            </Animated.View>
          )}
        </View>
      </ScrollView>

      {/* MODALS */}
      
      {/* Create/Edit Category Modal */}
      <CreateCategoryModal
        visible={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setParentForSubcategory(null);
          setEditingCategory(null);
        }}
        onSave={editingCategory ? handleEditCategory : handleCreateCategory}
        parentCategory={parentForSubcategory}
        editingCategory={editingCategory}
      />

      {/* Category Options Modal */}
      <CategoryOptionsModal
        visible={showOptionsModal}
        onClose={() => {
          setShowOptionsModal(false);
          setSelectedCategoryForAction(null);
        }}
        category={selectedCategoryForAction}
        onEdit={() => {
          setEditingCategory(selectedCategoryForAction);
          setShowOptionsModal(false);
          setShowCreateModal(true);
        }}
        onAddSubcategory={() => {
          setParentForSubcategory(selectedCategoryForAction);
          setShowOptionsModal(false);
          setShowCreateModal(true);
        }}
        onAddNewClient={() => {
          // Przekieruj do AddClient z pre-selected category
          setShowOptionsModal(false);
          navigation.navigate('AddClient', { 
            preSelectedCategoryId: selectedCategoryForAction?.id 
          });
        }}
        onAddClients={() => {
          setShowOptionsModal(false);
          setShowClientPicker(true);
        }}
        onDelete={handleDeleteCategory}
      />

      {/* Client Picker Modal */}
      <Modal visible={showClientPicker} animationType="slide" transparent>
        <View style={styles.pickerOverlay}>
          <View style={styles.pickerModal}>
            <View style={styles.pickerHeader}>
              <Text style={styles.pickerTitle}>
                Przypisz klientów: {selectedCategoryForAction?.name}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  setShowClientPicker(false);
                  setSelectedCategoryForAction(null);
                }}
              >
                <Ionicons name="close" size={24} color="#666" />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.pickerList}>
              {clients.map((client) => {
                const isAssigned = clientCategoryIds
                  .get(client.id)
                  ?.includes(selectedCategoryForAction?.id || '') || false;

                return (
                  <TouchableOpacity
                    key={client.id}
                    style={styles.pickerItem}
                    onPress={() => {
                      if (selectedCategoryForAction) {
                        handleToggleClientCategory(client.id, selectedCategoryForAction.id);
                      }
                    }}
                  >
                    <Text style={styles.pickerItemText}>{client.name}</Text>
                    <Ionicons
                      name={isAssigned ? 'checkmark-circle' : 'ellipse-outline'}
                      size={24}
                      color={isAssigned ? colors.primary : '#ccc'}
                    />
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
        </View>
      </Modal>

      <CustomAlert
        visible={alertConfig.visible}
        title={alertConfig.title}
        message={alertConfig.message}
        buttons={alertConfig.buttons}
        onClose={hideAlert}
      />
    </View>
  );
}

const getStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    color: colors.textPrimary,
  },
  subtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  headerButtons: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriesScroll: {
    maxHeight: 60,
    marginBottom: 8,
  },
  categoriesContent: {
    paddingHorizontal: 16,
    gap: 10,
    alignItems: 'flex-start',
  },
  categoryTile: {
    width: 90,
    height: 90,
    padding: 10,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  categoryTileSelected: {
    backgroundColor: colors.primary + '15',
    borderColor: colors.primary,
    borderWidth: 1.5,
    shadowColor: colors.primary,
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 8,
  },
  categoryChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryChipText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
    color: colors.textSecondary,
  },
  categoryChipTextSelected: {
    color: colors.background,
    fontFamily: 'Poppins-SemiBold',
  },
  categoryChipBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    backgroundColor: colors.border,
    minWidth: 24,
    alignItems: 'center',
  },
  categoryChipBadgeSelected: {
    backgroundColor: 'rgba(255,255,255,0.25)',
  },
  categoryChipBadgeText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 11,
    color: colors.textSecondary,
  },
  categoryChipBadgeTextSelected: {
    color: colors.background,
  },
  addCategoryChip: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'dashed',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryName: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 14,
  },
  categoryNameSelected: {
    color: colors.textPrimary,
    fontFamily: 'Poppins-SemiBold',
  },
  categoryCountBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    backgroundColor: colors.border,
  },
  categoryCountBadgeSelected: {
    backgroundColor: colors.primary,
  },
  categoryCountText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 10,
    color: colors.textSecondary,
  },
  categoryCountTextSelected: {
    color: colors.background,
  },
  categoryLocation: {
    fontFamily: 'Poppins-Regular',
    fontSize: 9,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  categoryCount: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: colors.primary,
  },
  categoryOptionsButton: {
    position: 'absolute',
    top: 6,
    right: 6,
    padding: 2,
  },
  addCategoryTile: {
    borderStyle: 'dashed',
    borderColor: colors.primary + '60',
    backgroundColor: 'transparent',
    justifyContent: 'center',
  },
  addCategoryIconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addCategoryText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: colors.primary,
    marginTop: 4,
  },
  addCategoryIcon: {
    marginBottom: 4,
  },
  subcategoryTile: {
    width: 100,
    padding: 10,
    opacity: 0.95,
  },
  subcategoryName: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 2,
    lineHeight: 14,
  },
  subcategoryBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: colors.primary,
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  subcategoryBadgeText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 10,
    color: 'white',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 15,
    paddingHorizontal: 16,
    height: 50,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontFamily: 'Poppins-Regular',
    fontSize: 15,
    color: colors.textPrimary,
  },
  clientsList: {
    flex: 1,
  },
  clientsListContent: {
    padding: 16,
    paddingBottom: 100,
  },
  clientCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 12,
  },
  clientAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clientAvatarText: {
    fontFamily: 'Poppins-Bold',
    fontSize: 20,
    color: colors.background,
  },
  clientInfo: {
    flex: 1,
  },
  clientNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  clientName: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: colors.textPrimary,
    flex: 1,
  },
  paidBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: `${colors.success}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unpaidBadge: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: `${colors.destructive}20`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  clientPhone: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: colors.textSecondary,
    marginBottom: 6,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  statusText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 12,
    color: colors.primary,
  },
  callButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background,
    borderWidth: 2,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 48,
  },
  emptyStateText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: colors.textSecondary,
    marginTop: 16,
    marginBottom: 24,
  },
  emptyStateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
  },
  emptyStateButtonText: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: colors.background,
  },
  pickerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  pickerModal: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },
  pickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  pickerTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: colors.textPrimary,
    flex: 1,
    marginRight: 12,
  },
  pickerList: {
    flex: 1,
  },
  pickerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f5f5f5',
  },
  pickerItemText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: colors.textPrimary,
  },
  // Podkategorie Grid
  subcategoriesGrid: {
    marginHorizontal: 16,
    marginBottom: 16,
  },
  subcategoriesTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  // Duże kafelki podkategorii (pełna szerokość)
  subcategoryCardLarge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: colors.primary,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  subcategoryCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  subcategoryCardInfo: {
    flex: 1,
  },
  subcategoryCardNameLarge: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  subcategoryCardCountLarge: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: colors.textSecondary,
  },
  subcategoryCardOptions: {
    padding: 8,
    marginLeft: 8,
  },
  // Grid Styles
  clientsGridContent: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  gridItem: {
    width: COLUMN_WIDTH,
  },
  clientCardGrid: {
    width: '100%',
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
  },
  statusDotGrid: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    zIndex: 1,
  },
  clientAvatarGrid: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  clientAvatarTextGrid: {
    fontFamily: 'Poppins-Bold',
    fontSize: 24,
    color: '#000000',
  },
  clientNameGrid: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 15,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 8,
  },
  badgeRowGrid: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paidBadgeGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  unpaidBadgeGrid: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  badgeTextGrid: {
    fontFamily: 'Poppins-Bold',
    fontSize: 9,
  },
  swipeAction: {
    backgroundColor: colors.card,
    width: 60,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
    marginLeft: 8,
  },
});

