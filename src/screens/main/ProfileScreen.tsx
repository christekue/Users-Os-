import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Switch,
  Modal,
  TextInput,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import {useAuth} from '../../context/AuthContext';

const ProfileScreen: React.FC<{navigation: any}> = ({navigation}) => {
  const {user, logout} = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [notifications, setNotifications] = useState({
    transactions: true,
    meteo: true,
    prix: false,
    subventions: true,
  });

  const [editData, setEditData] = useState({
    nom: user?.nom || '',
    email: user?.email || '',
    telephone: '',
    adresse: '',
  });

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter ?',
      [
        {text: 'Annuler', style: 'cancel'},
        {
          text: 'Déconnexion',
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.replace('Login');
          },
        },
      ]
    );
  };

  const handleSaveProfile = () => {
    Alert.alert('Succès', 'Profil mis à jour avec succès');
    setShowEditModal(false);
  };

  const menuItems = [
    {
      icon: 'account-circle',
      title: 'Informations personnelles',
      subtitle: 'Modifier vos données personnelles',
      onPress: () => setShowEditModal(true),
    },
    {
      icon: 'security',
      title: 'Sécurité',
      subtitle: 'Mot de passe, authentification',
      onPress: () => Alert.alert('Info', 'Fonctionnalité à venir'),
    },
    {
      icon: 'notifications',
      title: 'Notifications',
      subtitle: 'Gérer vos préférences',
      onPress: () => {},
      showNotifications: true,
    },
    {
      icon: 'description',
      title: 'Documents',
      subtitle: 'RIB, relevés, contrats',
      onPress: () => Alert.alert('Info', 'Fonctionnalité à venir'),
    },
    {
      icon: 'help',
      title: 'Aide et support',
      subtitle: 'FAQ, contact, assistance',
      onPress: () => Alert.alert('Info', 'Fonctionnalité à venir'),
    },
    {
      icon: 'info',
      title: 'À propos',
      subtitle: 'Version, mentions légales',
      onPress: () => Alert.alert('Banque Agricole Mobile', 'Version 1.0.0'),
    },
  ];

  const getTypeCompteText = (type: string) => {
    switch (type) {
      case 'agriculteur':
        return 'Agriculteur individuel';
      case 'entreprise_agricole':
        return 'Entreprise agricole';
      case 'cooperative':
        return 'Coopérative';
      default:
        return type;
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profil utilisateur */}
      <Card style={styles.profileCard}>
        <View style={styles.profileHeader}>
          <View style={styles.avatar}>
            <Icon name="person" size={40} color="#2E7D32" />
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.userName}>{user?.nom}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
            <Text style={styles.userType}>
              {getTypeCompteText(user?.typeCompte || '')}
            </Text>
          </View>
        </View>
        <View style={styles.accountInfo}>
          <Text style={styles.accountLabel}>Numéro de compte</Text>
          <Text style={styles.accountNumber}>{user?.numeroCompte}</Text>
        </View>
      </Card>

      {/* Menu des paramètres */}
      <View style={styles.menuSection}>
        {menuItems.map((item, index) => (
          <Card key={index} style={styles.menuCard}>
            {item.showNotifications ? (
              <View>
                <TouchableOpacity style={styles.menuItem} onPress={item.onPress}>
                  <Icon name={item.icon} size={24} color="#2E7D32" />
                  <View style={styles.menuItemContent}>
                    <Text style={styles.menuItemTitle}>{item.title}</Text>
                    <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                  </View>
                </TouchableOpacity>
                
                {/* Paramètres de notifications */}
                <View style={styles.notificationSettings}>
                  <View style={styles.notificationItem}>
                    <Text style={styles.notificationLabel}>Transactions</Text>
                    <Switch
                      value={notifications.transactions}
                      onValueChange={(value) =>
                        setNotifications({...notifications, transactions: value})
                      }
                      trackColor={{false: '#ccc', true: '#2E7D32'}}
                    />
                  </View>
                  <View style={styles.notificationItem}>
                    <Text style={styles.notificationLabel}>Météo</Text>
                    <Switch
                      value={notifications.meteo}
                      onValueChange={(value) =>
                        setNotifications({...notifications, meteo: value})
                      }
                      trackColor={{false: '#ccc', true: '#2E7D32'}}
                    />
                  </View>
                  <View style={styles.notificationItem}>
                    <Text style={styles.notificationLabel}>Prix des marchés</Text>
                    <Switch
                      value={notifications.prix}
                      onValueChange={(value) =>
                        setNotifications({...notifications, prix: value})
                      }
                      trackColor={{false: '#ccc', true: '#2E7D32'}}
                    />
                  </View>
                  <View style={styles.notificationItem}>
                    <Text style={styles.notificationLabel}>Subventions</Text>
                    <Switch
                      value={notifications.subventions}
                      onValueChange={(value) =>
                        setNotifications({...notifications, subventions: value})
                      }
                      trackColor={{false: '#ccc', true: '#2E7D32'}}
                    />
                  </View>
                </View>
              </View>
            ) : (
              <TouchableOpacity style={styles.menuItem} onPress={item.onPress}>
                <Icon name={item.icon} size={24} color="#2E7D32" />
                <View style={styles.menuItemContent}>
                  <Text style={styles.menuItemTitle}>{item.title}</Text>
                  <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
                </View>
                <Icon name="chevron-right" size={20} color="#ccc" />
              </TouchableOpacity>
            )}
          </Card>
        ))}
      </View>

      {/* Bouton de déconnexion */}
      <Card style={styles.logoutCard}>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={24} color="#F44336" />
          <Text style={styles.logoutText}>Déconnexion</Text>
        </TouchableOpacity>
      </Card>

      {/* Modal d'édition du profil */}
      <Modal
        visible={showEditModal}
        animationType="slide"
        presentationStyle="pageSheet">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => setShowEditModal(false)}>
              <Icon name="close" size={24} color="#333" />
            </TouchableOpacity>
            <Text style={styles.modalTitle}>Modifier le profil</Text>
            <View style={{width: 24}} />
          </View>

          <ScrollView style={styles.modalContent}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Nom complet</Text>
              <TextInput
                style={styles.input}
                value={editData.nom}
                onChangeText={(text) => setEditData({...editData, nom: text})}
                placeholder="Votre nom complet"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Email</Text>
              <TextInput
                style={styles.input}
                value={editData.email}
                onChangeText={(text) => setEditData({...editData, email: text})}
                placeholder="votre.email@exemple.com"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Téléphone</Text>
              <TextInput
                style={styles.input}
                value={editData.telephone}
                onChangeText={(text) => setEditData({...editData, telephone: text})}
                placeholder="06 12 34 56 78"
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Adresse</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                value={editData.adresse}
                onChangeText={(text) => setEditData({...editData, adresse: text})}
                placeholder="Votre adresse complète"
                multiline
                numberOfLines={3}
              />
            </View>

            <Button
              title="Enregistrer les modifications"
              onPress={handleSaveProfile}
              style={styles.saveButton}
            />
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  profileCard: {
    margin: 16,
  },
  profileHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#E8F5E8',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  profileInfo: {
    flex: 1,
  },
  userName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  userType: {
    fontSize: 14,
    color: '#2E7D32',
    fontWeight: '600',
  },
  accountInfo: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 16,
  },
  accountLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  accountNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  menuSection: {
    paddingHorizontal: 16,
  },
  menuCard: {
    marginBottom: 8,
    padding: 0,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  menuItemContent: {
    flex: 1,
    marginLeft: 16,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  menuItemSubtitle: {
    fontSize: 14,
    color: '#666',
  },
  notificationSettings: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  notificationItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  notificationLabel: {
    fontSize: 16,
    color: '#333',
  },
  logoutCard: {
    margin: 16,
    padding: 0,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F44336',
    marginLeft: 16,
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
  saveButton: {
    marginTop: 20,
  },
});

export default ProfileScreen;