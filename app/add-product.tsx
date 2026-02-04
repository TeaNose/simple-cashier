import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

import ProductForm from "@/components/product/product-form";
import ActionButtons from "@/components/ui/action-buttons";
import { BorderRadius, Colors, Shadow, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const AddProductScreen = () => {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const handleSubmit = () => {
    console.log("save");
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Tambah Produk
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Isi data produk baru
          </Text>
        </View>

        <View
          style={[
            styles.formCard,
            { backgroundColor: colors.surface },
            Shadow.sm,
          ]}
        >
          <ProductForm />
        </View>

        <ActionButtons
          onCancel={() => router.back()}
          onSave={handleSubmit}
          disabled={false}
        />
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
  formCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
  },
});

export default React.memo(AddProductScreen);
