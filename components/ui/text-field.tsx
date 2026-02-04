import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  View,
} from "react-native";
import { IconSymbol, IconSymbolName } from "./icon-symbol";
import { BorderRadius, Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type TextFieldProps = TextInputProps & {
  icon?: IconSymbolName;
  containerStyle?: object;
  title?: string;
};

const TextField = React.forwardRef<TextInput, TextFieldProps>(
  ({ icon, style, containerStyle, title, ...textInputProps }, ref) => {
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? "light"];

    return (
      <>
        {!!title && (
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        )}
        <View
          style={[
            styles.textInputContainer,
            {
              backgroundColor: colors.inputBackground,
              borderColor: colors.border,
            },
            containerStyle,
          ]}
        >
          {!!icon && (
            <View style={styles.iconContainer}>
              <IconSymbol name={icon} size={22} color={colors.textTertiary} />
            </View>
          )}

          <TextInput
            ref={ref}
            style={[styles.input, { color: colors.text }, style]}
            placeholderTextColor={colors.placeholder}
            {...textInputProps}
          />
        </View>
      </>
    );
  },
);

TextField.displayName = "TextField";

const styles = StyleSheet.create({
  textInputContainer: {
    paddingHorizontal: Spacing.lg,
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: Spacing.lg,
    minHeight: 48,
  },
  iconContainer: {
    marginRight: Spacing.sm,
  },
  input: {
    flex: 1,
    paddingVertical: Spacing.md,
    fontSize: 15,
  },
  title: {
    marginBottom: Spacing.sm,
    fontSize: 14,
    fontWeight: "600",
  },
});

export default React.memo(TextField);
