import React, { useEffect, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

type Transaction = {
  id: string;
  title: string;
  amount: string;
  date: string;
};

const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [inactiveTime, setInactiveTime] = useState<number>(0);
  const [sessionActive, setSessionActive] = useState<boolean>(true);
  const [showTimeoutAlert, setShowTimeoutAlert] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<number>(30);
  const alertTimeoutRef = useRef<number | null>(null);

  const accountData = {
    accountNumber: '123456789',
    accountBalance: 'RM2,500.00',
    transactions: [
      { id: '1', title: 'Payment to ABC', amount: 'RM100.00', date: '2025-08-18' },
      { id: '2', title: 'Deposit from XYZ', amount: 'RM200.00', date: '2025-08-17' },
      { id: '3', title: 'Payment to DEF', amount: 'RM50.00', date: '2025-08-16' },
    ],
  };

  useEffect(() => {
    if (!showTimeoutAlert) {
      const interval = setInterval(() => {
        setInactiveTime((prev) => prev + 1);
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);

      if (inactiveTime >= 30) {
        setShowTimeoutAlert(true);
        setCountdown(5); 
        alertTimeoutRef.current = setTimeout(() => {
          handleLogout();
        }, 5000);
      }

      return () => clearInterval(interval);
    } else {
      const alertInterval = setInterval(() => {
        setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);

      if (countdown === 0) {
        handleLogout();
      }

      return () => clearInterval(alertInterval);
    }
  }, [inactiveTime, showTimeoutAlert, countdown]);

  const handleLogout = () => {
    setSessionActive(false);
    setShowTimeoutAlert(false);
    navigation.navigate('Login');
    if (alertTimeoutRef.current) {
      clearTimeout(alertTimeoutRef.current);
    }
  };

  const handleStayLoggedIn = () => {
    setInactiveTime(0);
    setShowTimeoutAlert(false);
    setCountdown(30);
    if (alertTimeoutRef.current) {
      clearTimeout(alertTimeoutRef.current);
    }
  };

  const handleUserActivity = () => {
    setInactiveTime(0);
    setCountdown(30);
  };

  if (!sessionActive) {
    return null;
  }

  return (
    <View style={styles.container} onTouchStart={handleUserActivity}>
      <Text style={styles.heading}>Account Number: {accountData.accountNumber}</Text>
      <Text style={styles.balance}>Balance: {accountData.accountBalance}</Text>
      <Text style={styles.transactionsHeader}>Recent Transactions</Text>
      <FlatList
        data={accountData.transactions}
        keyExtractor={(item) => item.id}
        renderItem={({ item }: { item: Transaction }) => (
          <View style={styles.transactionItem}>
            <Text>{item.title}</Text>
            <Text>{item.amount}</Text>
            <Text>{item.date}</Text>
          </View>
        )}
      />
      <Text style={styles.countdown}>Session Timeout In: {countdown} seconds</Text>
      {showTimeoutAlert && (
        <View style={styles.alertBox}>
          <Text style={styles.alertText}>
            You have been inactive for a while. Do you want to stay logged in?
          </Text>
          <View style={styles.alertButtons}>
            <Text style={styles.alertButton} onPress={handleLogout}>No</Text>
            <Text style={styles.alertButton} onPress={handleStayLoggedIn}>Yes</Text>
          </View>
          <Text style={styles.alertCountdown}>Auto logout in {countdown} seconds</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  balance: {
    fontSize: 16,
    marginVertical: 10,
  },
  transactionsHeader: {
    fontSize: 18,
    marginVertical: 10,
    fontWeight: 'bold',
  },
  transactionItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  countdown: {
    marginTop: 20,
    fontSize: 16,
    color: 'red',
    textAlign: 'center',
  },
  alertBox: {
    position: 'absolute',
    top: '40%',
    left: '10%',
    right: '10%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    alignItems: 'center',
  },
  alertText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  alertButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '80%',
    marginBottom: 10,
  },
  alertButton: {
    fontSize: 16,
    color: 'blue',
    marginHorizontal: 20,
    padding: 10,
  },
  alertCountdown: {
    fontSize: 14,
    color: 'red',
    marginTop: 10,
  },
});

export default HomeScreen;