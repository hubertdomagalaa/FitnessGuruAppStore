import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useState } from 'react';
import {
    Modal,
    Platform,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { colors } from '../../theme/colors';
import { CreateTaskInput, PRIORITY_COLORS, Task, UpdateTaskInput } from '../../types/task';

interface TaskModalProps {
  visible: boolean;
  onClose: () => void;
  onSave: (data: CreateTaskInput | UpdateTaskInput) => void;
  onDelete?: () => void;
  editingTask?: Task | null;
}

export default function TaskModal({ visible, onClose, onSave, onDelete, editingTask }: TaskModalProps) {
  const [title, setTitle] = useState(editingTask?.title || '');
  const [description, setDescription] = useState(editingTask?.description || '');
  const [dueDate, setDueDate] = useState<Date | null>(
    editingTask?.due_date ? new Date(editingTask.due_date) : null
  );
  const [dueTime, setDueTime] = useState<Date | null>(
    editingTask?.due_time ? new Date(`2000-01-01T${editingTask.due_time}`) : null
  );
  const [priority, setPriority] = useState<'low' | 'normal' | 'high'>(editingTask?.priority || 'normal');
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  // Reset form when modal opens
  React.useEffect(() => {
    if (visible) {
      setTitle(editingTask?.title || '');
      setDescription(editingTask?.description || '');
      setDueDate(editingTask?.due_date ? new Date(editingTask.due_date) : null);
      setDueTime(editingTask?.due_time ? new Date(`2000-01-01T${editingTask.due_time}`) : null);
      setPriority(editingTask?.priority || 'normal');
    }
  }, [visible, editingTask]);

  const handleSave = () => {
    if (!title.trim()) return;

    const data: CreateTaskInput | UpdateTaskInput = {
      title: title.trim(),
      description: description.trim() || undefined,
      due_date: dueDate ? dueDate.toISOString().split('T')[0] : undefined,
      due_time: dueTime 
        ? `${dueTime.getHours().toString().padStart(2, '0')}:${dueTime.getMinutes().toString().padStart(2, '0')}`
        : undefined,
      priority,
    };

    onSave(data);
    onClose();
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('pl-PL', { 
      weekday: 'short', 
      day: 'numeric', 
      month: 'short' 
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('pl-PL', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <Modal visible={visible} animationType="slide" transparent>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>
              {editingTask ? 'Edytuj zadanie' : 'Nowe zadanie'}
            </Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color={colors.textSecondary} />
            </TouchableOpacity>
          </View>

          {/* Title Input */}
          <TextInput
            style={styles.titleInput}
            placeholder="Co chcesz zrobić?"
            placeholderTextColor={colors.textSecondary}
            value={title}
            onChangeText={setTitle}
            autoFocus
          />

          {/* Description Input */}
          <TextInput
            style={styles.descriptionInput}
            placeholder="Opis (opcjonalnie)"
            placeholderTextColor={colors.textSecondary}
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />

          {/* Date & Time Pickers */}
          <View style={styles.pickersRow}>
            <TouchableOpacity 
              style={styles.pickerButton}
              onPress={() => setShowDatePicker(true)}
            >
              <Ionicons name="calendar-outline" size={20} color={colors.primary} />
              <Text style={styles.pickerText}>
                {dueDate ? formatDate(dueDate) : 'Dodaj datę'}
              </Text>
              {dueDate && (
                <TouchableOpacity onPress={() => setDueDate(null)}>
                  <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.pickerButton}
              onPress={() => setShowTimePicker(true)}
            >
              <Ionicons name="time-outline" size={20} color={colors.primary} />
              <Text style={styles.pickerText}>
                {dueTime ? formatTime(dueTime) : 'Godzina'}
              </Text>
              {dueTime && (
                <TouchableOpacity onPress={() => setDueTime(null)}>
                  <Ionicons name="close-circle" size={18} color={colors.textSecondary} />
                </TouchableOpacity>
              )}
            </TouchableOpacity>
          </View>

          {/* Priority Selector */}
          <View style={styles.prioritySection}>
            <Text style={styles.sectionLabel}>Priorytet:</Text>
            <View style={styles.priorityButtons}>
              {(['low', 'normal', 'high'] as const).map((p) => (
                <TouchableOpacity
                  key={p}
                  style={[
                    styles.priorityButton,
                    priority === p && { backgroundColor: PRIORITY_COLORS[p] }
                  ]}
                  onPress={() => setPriority(p)}
                >
                  <Text style={[
                    styles.priorityButtonText,
                    priority === p && { color: '#FFF' }
                  ]}>
                    {p === 'low' ? 'Niski' : p === 'normal' ? 'Normalny' : 'Wysoki'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Save Button */}
          <View style={{ gap: 12 }}>
            <TouchableOpacity
              style={[styles.saveButton, !title.trim() && styles.saveButtonDisabled]}
              onPress={handleSave}
              disabled={!title.trim()}
            >
              <Text style={styles.saveButtonText}>
                {editingTask ? 'Zapisz zmiany' : 'Dodaj zadanie'}
              </Text>
            </TouchableOpacity>

            {editingTask && onDelete && (
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => {
                  onDelete();
                  onClose();
                }}
              >
                <Text style={styles.deleteButtonText}>Usuń zadanie</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Date Picker Modal */}
          {showDatePicker && (
            <DateTimePicker
              value={dueDate || new Date()}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(event, date) => {
                setShowDatePicker(false);
                if (date) setDueDate(date);
              }}
            />
          )}

          {/* Time Picker Modal */}
          {showTimePicker && (
            <DateTimePicker
              value={dueTime || new Date()}
              mode="time"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={(event, date) => {
                setShowTimePicker(false);
                if (date) setDueTime(date);
              }}
            />
          )}
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.card,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    paddingBottom: 40,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 20,
    fontFamily: 'Poppins-SemiBold',
    color: colors.textPrimary,
  },
  titleInput: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    fontFamily: 'Poppins-Medium',
    color: colors.textPrimary,
    marginBottom: 12,
  },
  descriptionInput: {
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 16,
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: colors.textPrimary,
    marginBottom: 16,
    minHeight: 80,
    textAlignVertical: 'top',
  },
  pickersRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  pickerButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: colors.background,
    borderRadius: 12,
    padding: 12,
  },
  pickerText: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
    color: colors.textPrimary,
  },
  prioritySection: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 14,
    fontFamily: 'Poppins-Medium',
    color: colors.textSecondary,
    marginBottom: 8,
  },
  priorityButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  priorityButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: colors.background,
    alignItems: 'center',
  },
  priorityButtonText: {
    fontSize: 13,
    fontFamily: 'Poppins-Medium',
    color: colors.textSecondary,
  },
  saveButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  saveButtonDisabled: {
    opacity: 0.5,
  },
  saveButtonText: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: colors.background,
  },
  deleteButton: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.destructive,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 15,
    fontFamily: 'Poppins-Medium',
    color: colors.destructive,
  },
});
