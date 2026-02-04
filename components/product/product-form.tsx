import { Picker } from "@react-native-picker/picker";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import TextField from "../ui/text-field";
import { BorderRadius, Colors, Spacing } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

const ProductForm = () => {
  const [name, setName] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [initialStock, setInitialStock] = React.useState("");
  const [unit, setUnit] = React.useState("");
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  return (
    <>
      <TextField
        value={name}
        title="Nama Produk"
        placeholder="Masukkan nama produk"
        onChangeText={(text: string) => setName(text)}
      />
      <TextField
        value={price}
        title="Harga Satuan"
        placeholder="Masukkan harga satuan"
        onChangeText={(text: string) => setPrice(text)}
        keyboardType="numeric"
      />
      <TextField
        value={initialStock}
        title="Stok Awal"
        placeholder="Masukkan stok awal"
        onChangeText={(text: string) => setInitialStock(text)}
        keyboardType="numeric"
      />

      <Text style={[styles.pickerTitle, { color: colors.text }]}>Satuan</Text>
      <View
        style={[
          styles.pickerWrapper,
          {
            borderColor: colors.border,
            backgroundColor: colors.inputBackground,
          },
        ]}
      >
        <Picker
          selectedValue={unit}
          onValueChange={setUnit}
          style={{ color: colors.text }}
        >
          <Picker.Item label="Kg" value="kg" />
          <Picker.Item label="Ikat" value="ikat" />
          <Picker.Item label="Pcs" value="pcs" />
          <Picker.Item label="Tray" value="tray" />
          <Picker.Item label="Liter" value="liter" />
        </Picker>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  pickerWrapper: {
    borderWidth: 1.5,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    overflow: "hidden",
  },
  pickerTitle: {
    marginBottom: Spacing.sm,
    fontSize: 14,
    fontWeight: "600",
  },
});

export default React.memo(ProductForm);
