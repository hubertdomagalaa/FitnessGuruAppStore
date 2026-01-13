import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import React, { useCallback, useState } from 'react';
import {
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, { FadeInUp, FadeOut } from 'react-native-reanimated';
import CustomAlert, { AlertButton } from '../../components/ui/CustomAlert';
import TaskModal from '../../components/ui/TaskModal';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { taskService } from '../../services/taskService';
import { colors } from '../../theme/colors';
import { CreateTaskInput, PRIORITY_COLORS, Task, UpdateTaskInput } from '../../types/task';

export default function TaskBoardScreen({ navigation }: any) {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  
  // Custom Alert State
  const [alertConfig, setAlertConfig] = useState<{
    visible: boolean;
    title: string;
    message: string;
    buttons: AlertButton[];
  }>({
    visible: false,
    title: '',
    message: '',
    buttons: [],
  });

  const hideAlert = () => {
    setAlertConfig(prev => ({ ...prev, visible: false }));
  };

  // Fetch tasks
  const fetchTasks = useCallback(async () => {
    if (!user) return;
    try {
      const data = await taskService.getTasks(user.id);
      setTasks(data);
    } catch (err: any) {
      console.error('Error fetching tasks:', err.message);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      fetchTasks();
    }, [fetchTasks])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTasks();
    setRefreshing(false);
  };

  // Separate tasks by category
  const today = new Date().toISOString().split('T')[0];
  
  const todayTasks = tasks.filter(t => t.due_date === today && !t.is_completed);
  const upcomingTasks = tasks.filter(t => t.due_date && t.due_date > today && !t.is_completed);
  const inboxTasks = tasks.filter(t => !t.due_date && !t.is_completed);
  const completedTasks = tasks.filter(t => t.is_completed);

  // Handlers
  const handleToggleComplete = async (task: Task) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      const { success } = await taskService.toggleComplete(task.id, task.is_completed);
      if (success) {
        fetchTasks();
      }
    } catch (err: any) {
      console.error('Error toggling task:', err.message);
    }
  };

  const handleDelete = (task: Task) => {
    setAlertConfig({
      visible: true,
      title: t('tasks.deleteTitle'),
      message: t('tasks.deleteConfirm').replace('{0}', task.title),
      buttons: [
        { 
          text: t('common.cancel'), 
          style: 'cancel',
          onPress: hideAlert
        },
        {
          text: t('common.delete'),
          style: 'destructive',
          onPress: async () => {
            hideAlert();
            try {
              const { success } = await taskService.deleteTask(task.id);
              if (success) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                fetchTasks();
              }
            } catch (err: any) {
              console.error('Error deleting task:', err.message);
            }
          },
        },
      ],
    });
  };

  const handleCreateTask = async (data: CreateTaskInput) => {
    if (!user) return;
    try {
      const { error } = await taskService.createTask(user.id, data);
      if (!error) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        fetchTasks();
      }
    } catch (err: any) {
      console.error('Error creating task:', err.message);
    }
  };

  const handleUpdateTask = async (data: UpdateTaskInput) => {
    if (!editingTask) return;
    try {
      const { error } = await taskService.updateTask(editingTask.id, data);
      if (!error) {
        fetchTasks();
      }
    } catch (err: any) {
      console.error('Error updating task:', err.message);
    } finally {
      setLoading(false);
      setEditingTask(null);
    }
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const handleClearCompleted = () => {
    setAlertConfig({
      visible: true,
      title: t('tasks.clearCompletedTitle'),
      message: t('tasks.clearCompletedConfirm'),
      buttons: [
        { 
          text: t('common.cancel'), 
          style: 'cancel', 
          onPress: hideAlert
        },
        {
          text: t('common.clear'),
          style: 'destructive',
          onPress: async () => {
            hideAlert();
            if (!user) return;
            try {
              const { success } = await taskService.deleteCompletedTasks(user.id);
              if (success) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                fetchTasks();
              }
            } catch (err: any) {
              console.error('Error clearing tasks:', err.message);
            }
          },
        },
      ],
    });
  };

  // Format date for display
  const formatDueDate = (dateString: string) => {
    const date = new Date(dateString);
    const options: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short' };
    return date.toLocaleDateString('pl-PL', options);
  };

  // Render task item - REDESIGNED
  const renderTaskItem = (task: Task, index: number) => {
    const priorityColor = PRIORITY_COLORS[task.priority];
    const isHighPriority = task.priority === 'high';
    
    return (
      <Animated.View
        key={task.id}
        entering={FadeInUp.delay(index * 40).springify()}
        exiting={FadeOut.duration(200)}
      >
        <TouchableOpacity
          style={[
            styles.taskItem,
            { borderLeftColor: priorityColor, borderLeftWidth: 4 }
          ]}
          onPress={() => handleToggleComplete(task)}
          onLongPress={() => handleDelete(task)}
          delayLongPress={500}
          activeOpacity={0.8}
        >
          {/* Checkbox - consistent style */}
          <TouchableOpacity
            style={[
              styles.checkbox,
              task.is_completed && styles.checkboxCompleted,
            ]}
            onPress={() => handleToggleComplete(task)}
          >
            {task.is_completed && (
              <Ionicons name="checkmark" size={14} color={colors.background} />
            )}
          </TouchableOpacity>

          {/* Content */}
          <View style={styles.taskContent}>
            {/* Title Row */}
            <View style={styles.titleRow}>
              <Text
                style={[
                  styles.taskTitle,
                  task.is_completed && styles.taskTitleCompleted
                ]}
                numberOfLines={2}
              >
                {task.title}
              </Text>
              {isHighPriority && !task.is_completed && (
                <View style={styles.highPriorityBadge}>
                  <Text style={styles.highPriorityText}>!</Text>
                </View>
              )}
            </View>
            
            {/* Description - NEW! */}
            {task.description && !task.is_completed && (
              <Text style={styles.taskDescription} numberOfLines={1}>
                {task.description}
              </Text>
            )}
            
            {/* Meta row: time + date */}
            <View style={styles.taskMeta}>
              {task.due_time && (
                <View style={styles.metaBadge}>
                  <Ionicons name="time-outline" size={12} color={colors.primary} />
                  <Text style={styles.metaText}>{task.due_time.substring(0, 5)}</Text>
                </View>
              )}
              {task.due_date && task.due_date !== today && (
                <View style={styles.metaBadge}>
                  <Ionicons name="calendar-outline" size={12} color={colors.textSecondary} />
                  <Text style={styles.metaTextSecondary}>{formatDueDate(task.due_date)}</Text>
                </View>
              )}
            </View>
          </View>

          {/* Edit button (instead of delete) */}
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => handleEdit(task)}
          >
            <Ionicons name="create-outline" size={18} color={colors.textSecondary} />
          </TouchableOpacity>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  // Render section
  const renderSection = (title: string, taskList: Task[], icon: string, emptyText: string) => {
    if (taskList.length === 0 && title !== 'Dziś') return null;

    return (
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <View style={styles.sectionIconContainer}>
            <Ionicons name={icon as any} size={18} color={colors.primary} />
          </View>
          <Text style={styles.sectionTitle}>{title}</Text>
          <View style={styles.countBadge}>
            <Text style={styles.countText}>{taskList.length}</Text>
          </View>
        </View>

        {taskList.length > 0 ? (
          <View style={styles.taskList}>
            {taskList.map((task, index) => renderTaskItem(task, index))}
          </View>
        ) : (
          <View style={styles.emptySection}>
            <Ionicons name="sparkles-outline" size={24} color={colors.textSecondary} />
            <Text style={styles.emptyText}>{emptyText}</Text>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>{t('tasks.title')}</Text>
          <Text style={styles.subtitle}>
            {t('tasks.subtitle').replace('{0}', tasks.filter(t => !t.is_completed).length.toString())}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => {
            setEditingTask(null);
            setShowModal(true);
          }}
        >
          <Ionicons name="add" size={28} color={colors.background} />
        </TouchableOpacity>
      </View>

      {/* Hint */}
      <View style={styles.hintContainer}>
        <Text style={styles.hintText}>
          {t('tasks.hint')}
        </Text>
      </View>

      {/* Content */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {renderSection(t('tasks.sectionToday'), todayTasks, 'sunny-outline', t('tasks.emptyToday'))}
        {renderSection(t('tasks.sectionUpcoming'), upcomingTasks, 'calendar-outline', '')}
        {renderSection(t('tasks.sectionNoDate'), inboxTasks, 'file-tray-outline', '')}
        
        {/* Completed section */}
        {completedTasks.length > 0 && (
          <View style={styles.completedSection}>
            <View style={styles.completedHeader}>
              <Text style={styles.completedTitle}>
                ✓ {t('tasks.sectionCompleted')} ({completedTasks.length})
              </Text>
              <TouchableOpacity onPress={handleClearCompleted}>
                <Text style={styles.clearButtonText}>{t('common.clear')}</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.taskList}>
              {completedTasks.slice(0, 5).map((task, index) => renderTaskItem(task, index))}
            </View>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Task Modal */}
      <TaskModal
        visible={showModal}
        onClose={() => {
          setShowModal(false);
          setEditingTask(null);
        }}
        onSave={(data) => {
          if (editingTask) {
            handleUpdateTask(data as UpdateTaskInput);
          } else {
            handleCreateTask(data as CreateTaskInput);
          }
        }}
        editingTask={editingTask}
        onDelete={() => {
          if (editingTask) {
            handleDelete(editingTask);
          }
        }}
      />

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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 12,
  },
  title: {
    fontSize: 28,
    fontFamily: 'Poppins-Bold',
    color: colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
    marginTop: 2,
  },
  addButton: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  hintContainer: {
    paddingHorizontal: 20,
    paddingBottom: 12,
  },
  hintText: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 28,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 14,
  },
  sectionIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: colors.primary + '15',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    flex: 1,
    fontSize: 17,
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  countBadge: {
    backgroundColor: colors.muted,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
  },
  countText: {
    fontSize: 13,
    fontFamily: 'Poppins-Bold',
    color: colors.textPrimary,
  },
  taskList: {
    gap: 10,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 16,
    gap: 14,
    // Shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  checkboxCompleted: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  taskContent: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  taskTitle: {
    flex: 1,
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
    lineHeight: 22,
  },
  taskTitleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.textSecondary,
    fontFamily: 'Poppins-Regular',
  },
  highPriorityBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: PRIORITY_COLORS.high,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highPriorityText: {
    fontSize: 12,
    fontFamily: 'Poppins-Bold',
    color: '#FFF',
  },
  taskDescription: {
    fontSize: 13,
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
    marginTop: 4,
    lineHeight: 18,
  },
  taskMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  metaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: colors.muted,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  metaText: {
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
    color: colors.primary,
  },
  metaTextSecondary: {
    fontSize: 12,
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
  },
  editButton: {
    padding: 6,
    marginTop: 2,
  },
  emptySection: {
    backgroundColor: colors.card,
    borderRadius: 14,
    padding: 32,
    alignItems: 'center',
    gap: 8,
  },
  emptyText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: colors.textSecondary,
  },
  completedSection: {
    marginTop: 8,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  completedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  completedTitle: {
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: colors.textSecondary,
  },
  clearButtonText: {
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    color: colors.primary,
  },
});
