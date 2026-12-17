import {useState, useEffect} from 'react';
import {TextInput, FlatList, ActivityIndicator, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';
import { getAuth, signInAnonymously } from '@react-native-firebase/auth';
import { collection, getFirestore, onSnapshot } from '@react-native-firebase/firestore';
function productManager() {
  const [loading, setLoading] = useState(true); // Set loading to true on component mount
  const [products, setProducts] = useState([]); // Initial empty array of users

  useEffect(() => {
    signInAnonymously(getAuth())
  .then(() => {
    console.log('User signed in anonymously');
  })
  .catch(error => {
    if (error.code === 'auth/operation-not-allowed') {
      console.log('Enable anonymous in your firebase console.');
    }
    console.error(error);
  });

    const subscriber = onSnapshot(
      collection(db, 'products'),
      querySnapshot => {
        const nextUsers = [];
        querySnapshot.forEach(documentSnapshot => {
          nextUsers.push({
            ...documentSnapshot.data(),
            key: documentSnapshot.id,
          });
        });
        setUsers(nextUsers);
        setLoading(false);
      },
      error => {
        console.error('Products listener failed:', error.message);
        setLoading(false);
      },
    );
    // Unsubscribe from events when no longer in use
    return () => subscriber();
  }, []);
  if (loading) {
    return <ActivityIndicator />;
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View>
            <Text style={styles.title}>Product Manager</Text>
            <Text style={styles.title}>Product Manager</Text>
            <button>Fetch JSON</button>
            <TextInput placeholder='import FireStore'></TextInput>
            <Text>Downloaded:</Text>
            <FlatList
                data={DATA}
                renderItem={({item}) => <Item title={item.id} />}
                keyExtractor={item => item.id}
            />
            <FlatList
                data={DATA}
                renderItem={({item}) => <Item title={item.name} />}
                keyExtractor={item => item.id}
            />
            <FlatList
                data={DATA}
                renderItem={({item}) => <Item title={item.title} />}
                keyExtractor={item => item.id}
            />
            <FlatList
                data={DATA}
                renderItem={({item}) => <Item title={item.price} />}
                keyExtractor={item => item.id}
            />
            <FlatList
                data={DATA}
                renderItem={({item}) => <Item title={item.stock} />}
                keyExtractor={item => item.id}
            />
        </View>
        <View style={styles.countContainer}>
          <Text>Count: {count}</Text>
        </View>
        <TouchableOpacity style={styles.button} onPress={onPress}>
          <Text>Press Here</Text>
        </TouchableOpacity>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 10,
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
  },
  countContainer: {
    alignItems: 'center',
    padding: 10,
  },
});

export default productManager;