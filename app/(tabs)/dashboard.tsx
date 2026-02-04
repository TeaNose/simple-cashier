import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { IconSymbol } from "@/components/ui/icon-symbol";
import {
  BorderRadius,
  Colors,
  Palette,
  Shadow,
  Spacing,
} from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

type SummaryCardProps = {
  title: string;
  value: string;
  icon: React.ComponentProps<typeof IconSymbol>["name"];
  iconBg: string;
  iconColor: string;
};

const SummaryCard = ({
  title,
  value,
  icon,
  iconBg,
  iconColor,
}: SummaryCardProps) => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  return (
    <View style={[styles.card, { backgroundColor: colors.surface }, Shadow.sm]}>
      <View style={[styles.cardIcon, { backgroundColor: iconBg }]}>
        <IconSymbol name={icon} size={22} color={iconColor} />
      </View>
      <Text style={[styles.cardValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.cardTitle, { color: colors.textSecondary }]}>
        {title}
      </Text>
    </View>
  );
};

const DashboardScreen = () => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={[styles.greeting, { color: colors.textSecondary }]}>
            Selamat datang
          </Text>
          <Text style={[styles.title, { color: colors.text }]}>
            Simple Cashier
          </Text>
        </View>

        <View style={styles.grid}>
          <SummaryCard
            title="Penjualan Hari Ini"
            value="Rp 0"
            icon="cart.fill"
            iconBg={Palette.primary50}
            iconColor={Palette.primary500}
          />
          <SummaryCard
            title="Total Produk"
            value="0"
            icon="shippingbox.fill"
            iconBg={Palette.accent50}
            iconColor={Palette.accent500}
          />
          <SummaryCard
            title="Transaksi"
            value="0"
            icon="clock.arrow.circlepath"
            iconBg="#FFF7ED"
            iconColor={Palette.warning}
          />
          <SummaryCard
            title="Pendapatan"
            value="Rp 0"
            icon="chart.bar.fill"
            iconBg="#FEF2F2"
            iconColor={Palette.error}
          />
        </View>

        <View
          style={[
            styles.recentSection,
            { backgroundColor: colors.surface },
            Shadow.sm,
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Aktivitas Terakhir
          </Text>
          <View style={styles.emptyState}>
            <IconSymbol
              name="clock.arrow.circlepath"
              size={40}
              color={colors.textTertiary}
            />
            <Text
              style={[styles.emptyStateText, { color: colors.textTertiary }]}
            >
              Belum ada aktivitas
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    padding: Spacing.xl,
  },
  header: {
    marginBottom: Spacing.xxl,
  },
  greeting: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: Spacing.xs,
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    marginBottom: Spacing.xxl,
  },
  card: {
    width: "47%",
    flexGrow: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: BorderRadius.sm,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  cardValue: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: Spacing.xs,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: "500",
  },
  recentSection: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    marginBottom: Spacing.lg,
  },
  emptyState: {
    alignItems: "center",
    paddingVertical: Spacing.xxxl,
    gap: Spacing.md,
  },
  emptyStateText: {
    fontSize: 14,
    fontWeight: "500",
  },
});

export default React.memo(DashboardScreen);
