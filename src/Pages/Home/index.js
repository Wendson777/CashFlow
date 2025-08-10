import { StyleSheet, View, Text, FlatList } from "react-native";

import Header from "../../Components/Header";
import Balance from "../../Components/Balance";
import Movements from "../../Components/Movements";
import Actions from "../../Components/Actions";

const list = [
  {
    id: 1,
    label: "Boleto conta luz",
    value: "300,90",
    date: "17/09/2025",
    type: 0, //debito
  },

  {
    id: 2,
    label: "Pix salario",
    value: "2.500,00",
    date: "17/09/2025",
    type: 1, //credito
  },
  {
    id: 3,
    label: "Product vendido",
    value: "500,00",
    date: "17/09/2025",
    type: 1, //credito
  },
];

export default function Home() {
  return (
    <View style={styles.container}>
      <Header name="Wendson Silveira" />

      <Balance saldo="9.250,90" gastos="-520,00" />

      <Actions />

      <Text style={styles.title}>Ultimas Movimentações</Text>

      <FlatList
        style={styles.list}
        data={list}
        keyExtractor={(item) => String(item.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <Movements data={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1, // ocupa toda a tela
    backgroundColor: "#fafafa", // cor de fundo clara
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    margin: 14,
  },

  list: {
    marginStart: 14,
    marginEnd: 14,
  },
});
