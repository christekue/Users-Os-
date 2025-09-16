import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

interface Transaction {
  id: string;
  description: string;
  montant: number;
  date: string;
  type: 'credit' | 'debit';
  categorie: string;
  beneficiaire?: string;
}

const TransactionsScreen: React.FC = () => {
  const [showVirementModal, setShowVirementModal] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState('tous');
  const [virementData, setVirementData] = useState({
    beneficiaire: '',
    iban: '',
    montant: '',
    motif: '',
  });

  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      description: 'Vente de céréales - Coopérative Agricole',
      montant: 2500.00,
      date: '2024-01-15',
      type: 'credit',
      categorie: 'Vente',
      beneficiaire: 'Coopérative Agricole du Centre',
    },
    {
      id: '2',
      description: 'Achat semences - SEMAG',
      montant: -850.00,
      date: '2024-01-14',
      type: 'debit',
      categorie: 'Fournitures',
      beneficiaire: 'SEMAG France',
    },
    {
      id: '3',
      description: 'Subvention PAC - Aide directe',
      montant: 1200.00,
      date: '2024-01-12',
      type: 'credit',
      categorie: 'Subvention',
      beneficiaire: 'ASP - Agence de Services et de Paiement',
    },
    {
      id: '4',
      description: 'Carburant agricole - Station Total',
      montant: -320.50,
      date: '2024-01-10',
      type: 'debit',
      categorie: 'Carburant',
      beneficiaire: 'Station Total Agri',
    },
    {
      id: '5',
      description: 'Vente de lait - Laiterie Moderne',
      montant: 1850.00,
      date: '2024-01-08',
      type: 'credit',
      categorie: 'Vente',
      beneficiaire: 'Laiterie Moderne',
    },
  ]);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'EUR',
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR');
  };

  const handleVirement = () => {
    if (!virementData.beneficiaire || !virementData.iban || !virementData.montant) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs obligatoires');
      return;
    }

    Alert.alert(
      'Confirmation',
      `Confirmer le virement de ${formatCurrency(parseFloat(virementData.montant))} vers ${virementData.beneficiaire} ?`,
      [
        {text: 'Annuler', style: 'cancel'},
        {
          text: 'Confirmer',
          onPress: () => {
            setShowVirementModal(false);
            setVirementData({beneficiaire: '', iban: '', montant: '', motif: ''});
            Alert.alert('Succès', 'Virement effectué avec succès');
          },
        },
      ]
    );
  };

  const periods = [
    {label: 'Tous', value: 'tous'},
    {label: '7 jours', value: '7j'},
    {label: '30 jours', value: '30j'},
    {label: '3 mois', value: '3m'},
  ];

  return (
    <View style={styles.container}>
      {/* Actions rapides */}
      <Card style={styles.actionsCard}>
        <View style={styles.actionsRow}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => setShowVirementModal(true)}>
            <Icon name="send" size={24} color="white" />
            <Text style={styles.actionButtonText}>Virement</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="qr-code-scanner" size={24} color="white" />
            <Text style={styles.actionButtonText}>Scanner</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <Icon name="receipt" size={24} color="white" />
            <Text style={styles.actionButtonText}>RIB</Text>
          </TouchableOpacity>
        </View>
      </Card>

      {/* Filtres par période */}
      <View style={styles.filtersContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.value}
              style={[
                styles.filterButton,
                selectedPeriod === period.value && styles.filterButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period.value)}>
              <Text
                style={[
                  styles.filterButtonText,
                  selectedPeriod === period.value && styles.filterButtonTextActive,
                ]}>
                {period.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Liste des transactions */}
      <ScrollView style={styles.transactionsList}>
        <Text style={styles.sectionTitle}>Historique des transactions</Text>
        {transactions.map((transaction) => (
          <Card key={transaction.id} style={styles.transactionCard}>
            <View style={styles.transactionContent}>
              <View
                style={[
                  styles.transactionIcon,
                  {
                    backgroundColor:
                      transaction.type === 'credit' ? '#E8F5E8' : '#FFEBEE',
                  },
                ]}>
                <Icon
                  name={transaction.type === 'credit' ? 'add' : 'remove'}
                  size={20}
                  color={transaction.type === 'credit' ? '#4CAF50' : '#F44336'}
                />
              </View>
              <View style={styles.transactionDetails}>
                <Text style={styles.transactionDescription}>
                  {transaction.description}
                </Text>
                <Text style={styles.transactionBeneficiaire}>
                  {transaction.beneficiaire}
                </Text>
                <View style={styles.transactionMeta}>
                  <Text style={styles.transactionDate}>
                    {formatDate(transaction.date)}
                  </Text>
                  <Text style={styles.transactionCategorie}>
                    {transaction.categorie}
                  </Text>
                </View>
              </View>
              <Text
                style={[
                  styles.transactionAmount,
                  {color: transaction.type === 'credit' ? '#4CAF50' : '#F44336'},
                ]}>
                {transaction.type === 'credit' ? '+' : ''}
                {formatCurrency(Math.abs(transaction.montant))}
              </Text>
            </View>
          </Card>
        ))}
      </ScrollView>

      {/* Modal de virement */}
      <Modal
        visible={showVirementModal}
        animationType="slide"
        presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowVirementModal(false)}>
              <Icon name="close" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Nouveau virement</Text>
            <View style={{width: 24}} />
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Bénéficiaire *</Text>
              <TextInput
                style={styles.input}
                placeholder="Nom du bénéficiaire"
                value={virementData.beneficiaire}
                onChangeText={(text) =>
                  setVirementData({...virementData, beneficiaire: text})
                }
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>IBAN *</Text>
              <TextInput
                style={styles.input}
                placeholder="FR76 1234 5678 9012 3456 7890 123"
                value={virementData.iban}
                onChangeText={(text) =>
                  setVirementData({...virementData, iban: text})
                }
                autoCapitalize="characters"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Montant *</Text>
              <TextInput
                style={styles.input}
                placeholder="0,00"
                value={virementData.montant}
                onChangeText={(text) =>
                  setVirementData({...virementData, montant: text})
                }
                keyboardType="numeric"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Motif</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Motif du virement (optionnel)"
                value={virementData.motif}
                onChangeText={(text) =>
                  setVirementData({...virementData, motif: text})
                }
                multiline
                numberOfLines={3}
              />
            </View>

            <Button
              title="Effectuer le virement"
              onPress={handleVirement}
              style={styles.submitButton}
            />
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  actionsCard: {
    margin: 16,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  actionButton: {
    backgroundColor: '#2E7D32',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
  },
  actionButtonText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
    marginTop: 4,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  filterButton: {
    backgroundColor: 'white',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 8,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filterButtonActive: {
    backgroundColor: '#2E7D32',
    borderColor: '#2E7D32',
  },
  filterButtonText: {
    color: '#666',
    fontSize: 14,
    fontWeight: '600',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  transactionsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  transactionCard: {
    marginBottom: 8,
    padding: 16,
  },
  transactionContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  transactionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  transactionDetails: {
    flex: 1,
  },
  transactionDescription: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  transactionBeneficiaire: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  transactionMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  transactionDate: {
    fontSize: 12,
    color: '#999',
  },
  transactionCategorie: {
    fontSize: 12,
    color: '#2E7D32',
    fontWeight: '600',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'white',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalContent: {
    flex: 1,
    padding: 16,
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  submitButton: {
    marginTop: 20,
  },
});

export default TransactionsScreen;