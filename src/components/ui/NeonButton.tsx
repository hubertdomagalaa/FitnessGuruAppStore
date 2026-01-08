import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps } from 'react-native';
import { useTheme } from '../../contexts/ThemeContext';
import { spacing, typography } from '../../theme/colors';

interface NeonButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'secondary' | 'outline';
  textStyle?: any;
}

export const NeonButton: React.FC<NeonButtonProps> = ({ 
  title, 
  variant = 'primary', 
  style, 
  textStyle,
  ...props 
}) => {
  const { colors } = useTheme();

  const isOutline = variant === 'outline';

  return (
    <TouchableOpacity 
      activeOpacity={0.7}
      style={[
        styles.button,
        !isOutline && {
          shadowColor: colors.primary,
          shadowOffset: { width: 0, height: 0 },
          shadowOpacity: 0.5,
          shadowRadius: 10,
          elevation: 5,
        },
        style
      ]}
      {...props}
    >
      <LinearGradient
        colors={
          isOutline 
            ? ['transparent', 'transparent'] 
            : [colors.primary, colors.secondary]
        }
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.gradient,
          isOutline && {
            borderWidth: 1,
            borderColor: colors.primary,
            backgroundColor: 'transparent',
          }
        ]}
      >
        <Text 
          style={[
            styles.text, 
            { color: isOutline ? colors.primary : '#000000' },
            textStyle
          ]}
        >
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    marginVertical: spacing.sm,
  },
  gradient: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontFamily: typography.fontFamily.bold,
    fontSize: 16,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
