import React, { useState } from "react";
import {
  Button,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { LoanData } from "../hooks/useLoanCalculator";

type Props = {
  onCalculate: (data: LoanData) => void;
};

const LoanForm: React.FC<Props> = ({ onCalculate }) => {
  const [clientName, setClientName] = useState("");
  const [amount, setAmount] = useState("");
  const [annualRate, setAnnualRate] = useState("");
  const [termMonths, setTermMonths] = useState("");
  const [startDate, setStartDate] = useState("");
  const [svsdAnnualRate, setSvsdAnnualRate] = useState("");
  const [moratoryAnnualRate, setMoratoryAnnualRate] = useState("");
  const [daysLate, setDaysLate] = useState("");

  const handleClick = () => {

    const data: LoanData = {
      clientName: clientName,
      amount: Number(amount),
      annualRate: Number(annualRate),
      termMonths: Number(termMonths),
      startDate: startDate,
      svsdAnnualRate: svsdAnnualRate ? Number(svsdAnnualRate) : 0,
      moratoryAnnualRate: moratoryAnnualRate ? Number(moratoryAnnualRate) : 0,
      daysLate: daysLate ? Number(daysLate) : 0,
    };

    onCalculate(data);
  };

  return (
    <ScrollView style={styles.container}>

      <Text>Nombre</Text>
      <TextInput
        style={styles.input}
        value={clientName}
        onChangeText={setClientName}
      />


      <Text>Monto del préstamo</Text>
      <TextInput
        style={styles.input}
        value={amount}
        onChangeText={setAmount}
        keyboardType="numeric"
      />

      <Text>Tasa de interés corriente anual (%) </Text>
      <TextInput
        style={styles.input}
        value={annualRate}
        onChangeText={setAnnualRate}
        keyboardType="numeric"
      />

      <Text>Plazo en meses</Text>
      <TextInput
        style={styles.input}
        value={termMonths}
        onChangeText={setTermMonths}
        keyboardType="numeric"
      />

      <Text>Fecha de desembolso (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        value={startDate}
        onChangeText={setStartDate}
      />

      <Text>Tasa anual SVSD (%)</Text>
      <TextInput
        style={styles.input}
        value={svsdAnnualRate}
        onChangeText={setSvsdAnnualRate}
        keyboardType="numeric"
      />

      <Text>Tasa anual interés moratorio (%)</Text>
      <TextInput
        style={styles.input}
        value={moratoryAnnualRate}
        onChangeText={setMoratoryAnnualRate}
        keyboardType="numeric"
      />

      <Text>Días de mora</Text>
      <TextInput
        style={styles.input}
        value={daysLate}
        onChangeText={setDaysLate}
        keyboardType="numeric"
      />

      <View style={styles.buttonContainer}>
        <Button title="Calcular préstamo" onPress={handleClick} />
      </View>
    </ScrollView>
  );
};

export default LoanForm;

const styles = StyleSheet.create({
  container: {
    padding: 10,
  },
  title: {
    marginTop: 10,
    marginBottom: 5,
    fontWeight: "bold",
  },
  input: {
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 4,
    marginBottom: 8,
  },
  buttonContainer: {
    marginTop: 10,
    marginBottom: 15,
  },
});
