import React from 'react';
import { StyleSheet, ViewProps } from 'react-native';
import { spacing } from '../../theme/colors';
import { GlassView } from './GlassView';

interface GlassCardProps extends ViewProps {
  intensity?: number;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  style, 
  intensity = 55,
  ...props 
}) => {
  return (
    <GlassView 
      intensity={intensity}
      style={[styles.card, style]}
      {...props}
    >
      {children}
    </GlassView>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
});
