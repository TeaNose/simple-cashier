import React from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";
import { BorderRadius, Colors, Spacing, Shadow } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type ActionButtonsProps = {
  onCancel: () => void;
  onSave: () => void;
  saveLabel?: string;
  cancelLabel?: string;
  disabled?: boolean;
  containerStyle?: ViewStyle;
};

const ActionButtons = ({
  onCancel,
  onSave,
  saveLabel = "Simpan",
  cancelLabel = "Batal",
  disabled = false,
  containerStyle,
}: ActionButtonsProps) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  return (
    <View style={[styles.container, containerStyle]}>
      <TouchableOpacity
        onPress={onCancel}
        style={[styles.cancelButton, { borderColor: colors.border }]}
        activeOpacity={0.7}
      >
        <Text style={[styles.cancelText, { color: colors.textSecondary }]}>
          {cancelLabel}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={onSave}
        disabled={disabled}
        style={[
          styles.saveButton,
          { backgroundColor: colors.primary },
          disabled && styles.disabledButton,
        ]}
        activeOpacity={0.7}
      >
        <Text style={styles.saveText}>{saveLabel}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },
  cancelButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    minHeight: 48,
  },
  cancelText: {
    fontSize: 15,
    fontWeight: "600",
  },
  saveButton: {
    flex: 1,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.md,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 48,
    ...Shadow.sm,
  },
  saveText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#fff",
  },
  disabledButton: {
    opacity: 0.5,
  },
});

export default React.memo(ActionButtons);
