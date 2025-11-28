import AmortizationPlan from "@/components/AmortizationPlan";
import LoanForm from "@/components/LoanForm";
import { LoanData, useLoanCalculator } from "@/hooks/useLoanCalculator";
import React, { useState } from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";


const App: React.FC = () => {
  const { result, calcularPrestamo } = useLoanCalculator();
  const [clientName, setClientName] = useState("");

  const handleCalculate = (data: LoanData) => {
    setClientName(data.clientName);
    calcularPrestamo(data);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar />
      <View style={styles.container}>
        <Text style={styles.title}>Calculadora de préstamos</Text>
        <LoanForm onCalculate={handleCalculate} />
        <AmortizationPlan clientName={clientName} result={result} />
      </View>
    </SafeAreaView>
  );
};

export default App;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
  },
  title: {
    marginTop: 10,
    marginBottom: 8,
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
