import { useState } from "react";

export type LoanData = {
  clientName: string;
  amount: number;
  annualRate: number;
  termMonths: number;
  startDate: string;
  svsdAnnualRate?: number;
  moratoryAnnualRate?: number;
  daysLate?: number;
};

export function useLoanCalculator() {
  const [result, setResult] = useState<any>(null);

  const calcularPrestamo = (data: LoanData) => {


    const amount = data.amount;
    const annualRate = data.annualRate;
    const termMonths = data.termMonths;
    const startDate = data.startDate;
    const svsdAnnualRate = data.svsdAnnualRate || 0;
    const moratoryAnnualRate = data.moratoryAnnualRate || 0;
    const daysLate = data.daysLate || 0;

    const monthlyRate = annualRate / 100 / 12;
    const svsdMonthlyRate = svsdAnnualRate / 100 / 12;
    const moratoryDailyRate = moratoryAnnualRate / 100 / 365;

    let cuota = 0;
    if (monthlyRate === 0) {
      cuota = amount / termMonths;
    } else {
      cuota =
        (amount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -termMonths));
    }

    let saldo = amount;
    const schedule: any[] = [];
    const fechaInicial = new Date(startDate);

    let totalInterest = 0;
    let totalSVSD = 0;
    let totalMoratory = 0;
    let totalPaid = 0;

    for (let i = 1; i <= termMonths; i++) {
      const interes = saldo * monthlyRate;
      const svsd = saldo * svsdMonthlyRate;
      const interesMora =
        daysLate > 0 ? saldo * moratoryDailyRate * daysLate : 0;

      const capital = cuota - interes - svsd;

      saldo = saldo - capital;
      if (saldo < 0.01) {
        saldo = 0;
      }

      const fechaCuota = new Date(fechaInicial);
      fechaCuota.setMonth(fechaCuota.getMonth() + (i - 1));

      const pagoTotal = cuota + interesMora;

      totalInterest += interes;
      totalSVSD += svsd;
      totalMoratory += interesMora;
      totalPaid += pagoTotal;

      schedule.push({
        installment: i,
        date: fechaCuota.toISOString().slice(0, 10),
        payment: Number(cuota.toFixed(2)),
        interest: Number(interes.toFixed(2)),
        principal: Number(capital.toFixed(2)),
        svsd: Number(svsd.toFixed(2)),
        moratoryInterest: Number(interesMora.toFixed(2)),
        totalPayment: Number(pagoTotal.toFixed(2)),
        remainingBalance: Number(saldo.toFixed(2)),
      });
    }

    setResult({
      cuota: Number(cuota.toFixed(2)),
      schedule,
      totalInterest: Number(totalInterest.toFixed(2)),
      totalSVSD: Number(totalSVSD.toFixed(2)),
      totalMoratory: Number(totalMoratory.toFixed(2)),
      totalPaid: Number(totalPaid.toFixed(2)),
    });
  };

  return {
    result,
    calcularPrestamo,
  };
}
