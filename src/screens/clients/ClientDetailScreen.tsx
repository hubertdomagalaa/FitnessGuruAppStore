import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import React, { useCallback, useState } from 'react';
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import CustomAlert, { AlertButton } from '../../components/ui/CustomAlert';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { ClientPhoto, photoUploadService } from '../../services/photoUploadService';
import { colors } from '../../theme/colors';

interface Client {
  id: string;
  name: string;
  phone?: string;
  notes?: string;
  photos?: ClientPhoto[];
}



export default function ClientDetailScreen({ navigation, route }: any) {
  const { user } = useAuth();
  const { clientId } = route.params;

  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);

  // Photos and notes
  const [photos, setPhotos] = useState<ClientPhoto[]>([]);
  const [notes, setNotes] = useState('');
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [savingNotes, setSavingNotes] = useState(false);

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

  const fetchData = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    try {
      // Fetch client
      const { data: clientData, error: clientError } = await supabase
        .from('clients')
        .select('*')
        .eq('id', clientId)
        .single();

      if (clientError) throw clientError;
      setClient(clientData);
      setPhotos((clientData.photos as ClientPhoto[]) || []);
      setNotes(clientData.notes || '');
    } catch (error: any) {
      showAlert('Error', (error as any).message);
    } finally {
      setLoading(false);
    }
  }, [user, clientId, showAlert]);

  useFocusEffect(
    useCallback(() => {
      fetchData();
    }, [fetchData])
  );

  const handleAddPhoto = async () =>{
    if (!user || !client) return;

    try {
      setUploadingPhoto(true);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

      const newPhoto = await photoUploadService.pickAndUploadPhoto(user.id, clientId);
      
      if (newPhoto) {
        setPhotos(prev => [...prev, newPhoto]);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error: any) {
      console.error('Error adding photo:', error);
      showAlert('Error', 'Failed to upload photo');
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setUploadingPhoto(false);
    }
  };

  const handleDeletePhoto = async (photoId: string) => {
    if (!user) return;

    showAlert(
      'Delete Photo',
      'Are you sure you want to delete this photo?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const success = await photoUploadService.removePhotoFromClient(clientId, photoId);
              
              if (success) {
                setPhotos(prev => prev.filter(p => p.id !== photoId));
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              }
            } catch (error: any) {
              console.error('Error deleting photo:', error);
              showAlert('Error', 'Failed to delete photo');
            }
          },
        },
      ]
    );
  };

  const handleNotesChange = async (text: string) => {
    setNotes(text);
    
    // Debounce auto-save
    if (savingNotes) return;
    
    setTimeout(async () => {
      try {
        setSavingNotes(true);
        
        const { error } = await supabase
          .from('clients')
          .update({ notes: text })
          .eq('id', clientId);

        if (error) throw error;
      } catch (error: any) {
        console.error('Error saving notes:', error);
      } finally {
        setSavingNotes(false);
      }
    }, 1000);
  };


  if (loading || !client) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{client.name}</Text>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('AddClient', { client })}
        >
          <Ionicons name="create-outline" size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Contact Info */}
        {client.phone && (
          <Animated.View entering={FadeInDown.delay(0)} style={styles.notesSection}>
            <View style={styles.notesSectionHeader}>
              <Ionicons name="call" size={20} color={colors.primary} />
              <Text style={styles.notesSectionTitle}>Telefon</Text>
            </View>
            <TouchableOpacity onPress={() => {/* Maybe adding call intent later */}}>
              <Text style={styles.notesText}>{client.phone}</Text>
            </TouchableOpacity>
          </Animated.View>
        )}

        {/* Progress Notes & Photos */}
        <Animated.View entering={FadeInDown.delay(100)} style={styles.progressSection}>
          <View style={styles.progressHeader}>
            <View style={styles.progressHeaderLeft}>
              <Ionicons name="create" size={20} color={colors.primary} />
              <Text style={styles.progressTitle}>Progress Notes</Text>
            </View>
            <TouchableOpacity 
              onPress={handleAddPhoto}
              disabled={uploadingPhoto}
              style={styles.addPhotoButton}
            >
              {uploadingPhoto ? (
                <Text style={styles.addPhotoText}>...</Text>
              ) : (
                <>
                  <Ionicons name="image" size={20} color={colors.primary} />
                  <Text style={styles.addPhotoText}>Add Photo</Text>
                </>
              )}
            </TouchableOpacity>
          </View>

          {/* Photos Grid */}
          {photos.length > 0 && (
            <View style={styles.photosGrid}>
              {photos.map((photo) => (
                <TouchableOpacity
                  key={photo.id}
                  style={styles.photoContainer}
                  onLongPress={() => handleDeletePhoto(photo.id)}
                >
                  <Image source={{ uri: photo.url }} style={styles.photoThumbnail} />
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Rich Text Editor for Notes */}
          <View style={styles.notesInputContainer}>
            <TextInput
              multiline
              value={notes}
              onChangeText={handleNotesChange}
              placeholder="Add notes, observations, measurements...
  • Training progress
  • Body measurements
  • Diet notes
  • Goals and achievements"
              placeholderTextColor={colors.textSecondary}
              style={styles.notesInput}
              textAlignVertical="top"
              selectionColor={colors.primary}
            />
            {savingNotes ? (
              <View style={styles.savingBadge}>
                <Text style={styles.savingText}>Saving...</Text>
              </View>
            ) : notes.length > 0 ? (
              <Text style={styles.lastSavedText}>Last saved just now</Text>
            ) : null}
          </View>
        </Animated.View>
      </ScrollView>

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 16,
    color: colors.textSecondary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 20,
    color: colors.textPrimary,
  },
  editButton: {
    padding: 4,
  },
  content: {
    flex: 1,
  },

  notesSection: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  notesSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  notesSectionTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: colors.textPrimary,
  },
  notesText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 14,
    color: colors.textPrimary,
    lineHeight: 22,
  },

  // Progress section styles
  progressSection: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  progressTitle: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 16,
    color: colors.textPrimary,
  },
  addPhotoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: `${colors.primary}20`,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addPhotoText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 13,
    color: colors.primary,
  },
  photosGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  photoContainer: {
    width: 100,
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: colors.muted,
  },
  photoThumbnail: {
    width: '100%',
    height: '100%',
  },
  notesInputContainer: {
    backgroundColor: colors.background,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  notesInput: {
    fontFamily: 'Poppins-Regular',
    padding: 18,
    fontSize: 15,
    color: colors.textPrimary,
    minHeight: 250,
    lineHeight: 24,
  },
  savingBadge: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,0,0,0.05)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  savingText: {
    fontFamily: 'Poppins-Medium',
    fontSize: 11,
    color: colors.textSecondary,
  },
  lastSavedText: {
    fontFamily: 'Poppins-Regular',
    fontSize: 11,
    color: colors.textSecondary,
    textAlign: 'right',
    marginTop: -20, // Move into padding area if needed or keep below
    marginRight: 12,
    marginBottom: 8,
    opacity: 0.6,
  },
});
