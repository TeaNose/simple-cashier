import TextField from "@/components/ui/text-field";
import { IconSymbol } from "@/components/ui/icon-symbol";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BorderRadius, Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const CashierScreen = () => {
  const [keyword, setKeyword] = React.useState("");
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Kasir</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Cari dan tambahkan produk
        </Text>
      </View>

      <TextField
        icon="magnifyingglass.circle.fill"
        placeholder="Cari produk ..."
        value={keyword}
        onChangeText={(text: string) => setKeyword(text)}
        containerStyle={{
          backgroundColor: colors.surface,
          borderColor: colors.border,
        }}
      />

      <View style={styles.emptyState}>
        <View
          style={[
            styles.emptyIconContainer,
            { backgroundColor: colors.primaryLight },
          ]}
        >
          <IconSymbol name="cart.fill" size={48} color={colors.primary} />
        </View>
        <Text style={[styles.emptyTitle, { color: colors.text }]}>
          Keranjang Kosong
        </Text>
        <Text style={[styles.emptySubtitle, { color: colors.textTertiary }]}>
          Cari dan pilih produk untuk memulai transaksi
        </Text>
      </View>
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
  },
});

export default React.memo(CashierScreen);
