import { IconSymbol } from "@/components/ui/icon-symbol";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BorderRadius, Colors, Palette, Shadow, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const StockOpnameScreen = () => {
  const onPressAddProduct = () => router.push("../add-product");
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Stock Opname</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Kelola inventaris produk
        </Text>
      </View>

      <View style={styles.emptyState}>
        <View
          style={[
            styles.emptyIconContainer,
            { backgroundColor: colors.accentLight },
          ]}
        >
          <IconSymbol name="shippingbox.fill" size={48} color={colors.accent} />
        </View>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          Belum Ada Produk
        </Text>
        <Text style={[styles.emptySubtitle, { color: colors.textTertiary }]}>
          Tambahkan produk pertama Anda dengan tombol di bawah
        </Text>
      </View>

      <Pressable
        style={[styles.fab, { backgroundColor: colors.primary }, Shadow.lg]}
        onPress={onPressAddProduct}
      >
        <IconSymbol name="plus" size={28} color={Palette.white} />
      </Pressable>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.xxl,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "500",
  },
  emptyState: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 80,
    gap: Spacing.sm,
  },
  emptyIconContainer: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  emptySubtitle: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    maxWidth: 240,
  },
  fab: {
    position: "absolute",
    bottom: Spacing.xxl,
    right: Spacing.xl,
    width: 56,
    height: 56,
    borderRadius: BorderRadius.full,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default React.memo(StockOpnameScreen);
