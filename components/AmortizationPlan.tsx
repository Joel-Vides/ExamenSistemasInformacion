import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

type Props = {
  clientName: string;
  result: any;
};

const AmortizationPlan: React.FC<Props> = ({ clientName, result }) => {
  if (!result) {
    return (
      <View style={styles.empty}>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Resumen del préstamo</Text>
      {clientName ? <Text>Cliente: {clientName}</Text> : null}
      <Text>Cuota mensual: L. {result.cuota}</Text>
      <Text>Total intereses: L. {result.totalInterest}</Text>
      <Text>Total SVSD: L. {result.totalSVSD}</Text>
      <Text>Total interés moratorio: L. {result.totalMoratory}</Text>
      <Text>Total pagado: L. {result.totalPaid}</Text>

      <Text style={[styles.title, { marginTop: 10 }]}>Plan de amortización</Text>

      <ScrollView horizontal>
        <View>
          <View style={styles.rowHeader}>
            <Text style={[styles.cell, styles.header]}>#</Text>
            <Text style={[styles.cell, styles.header]}>Fecha</Text>
            <Text style={[styles.cell, styles.header]}>Cuota</Text>
            <Text style={[styles.cell, styles.header]}>Interés</Text>
            <Text style={[styles.cell, styles.header]}>Capital</Text>
            <Text style={[styles.cell, styles.header]}>SVSD</Text>
            <Text style={[styles.cell, styles.header]}>Int. Mora</Text>
            <Text style={[styles.cell, styles.header]}>Total</Text>
            <Text style={[styles.cell, styles.header]}>Saldo</Text>
          </View>

          {result.schedule.map((item: any) => (
            <View style={styles.row} key={item.installment}>
              <Text style={styles.cell}>{item.installment}</Text>
              <Text style={styles.cell}>{item.date}</Text>
              <Text style={styles.cell}>{item.payment}</Text>
              <Text style={styles.cell}>{item.interest}</Text>
              <Text style={styles.cell}>{item.principal}</Text>
              <Text style={styles.cell}>{item.svsd}</Text>
              <Text style={styles.cell}>{item.moratoryInterest}</Text>
              <Text style={styles.cell}>{item.totalPayment}</Text>
              <Text style={styles.cell}>{item.remainingBalance}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default AmortizationPlan;

const styles = StyleSheet.create({
  empty: {
    padding: 10,
  },
  container: {
    paddingHorizontal: 10,
    paddingBottom: 20,
  },
  title: {
    fontWeight: "bold",
    marginBottom: 4,
  },
  rowHeader: {
    flexDirection: "row",
    backgroundColor: "#eee",
  },
  row: {
    flexDirection: "row",
  },
  cell: {
    minWidth: 70,
    fontSize: 11,
    padding: 3,
  },
  header: {
    fontWeight: "bold",
  },
});
