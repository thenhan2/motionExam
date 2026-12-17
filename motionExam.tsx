import {useState,useEffect} from 'react';
import {NativeEventEmitter, NativeModules, StyleSheet, Text, TouchableHighlight, View} from 'react-native';
import {SafeAreaView, SafeAreaProvider} from 'react-native-safe-area-context';

const App = () => {
  const {MotionModule} = NativeModules;
  const [isTracking, setTracking] = useState(0);
  const stoptracking = () => setTracking(MotionModule.stopTracking());
  const startTracking = () => setTracking(MotionModule.startTracking());

  useEffect(() => {
    const eventEmitter = new NativeEventEmitter(NativeModules.ToastExample);
    let eventListener = eventEmitter.addListener('Motionexam', event => {
      setTracking.MotionModule(); // "someValue"
    });

    // Removes the listener once unmounted
    return () => {
      eventListener.remove();
    };
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <View>
          <Text style={styles.title}>Motion Sensor Stracker</Text>
          <Text>x: {MotionModule?.x?? ""}</Text>
          <Text>y: {MotionModule?.y?? ""}</Text>
          <Text>z: {MotionModule?.z?? ""}</Text>
          <Text>Magnitude: {MotionModule?.registered?? ""}</Text>
          <Text>Skake Count: {MotionModule?.count?? ""}</Text>
        </View>
        <TouchableHighlight onPress={startTracking}>
          <View style={styles.button}>
            <Text>START TRACKING</Text>
          </View>
        </TouchableHighlight>

        <TouchableHighlight onPress={stoptracking}>
          <View style={styles.button}>
            <Text>STOP TRACKING</Text>
          </View>
        </TouchableHighlight>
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
  countText: {
    color: '#FF00FF',
  },
  title:{
    color: '#0000',
    fontSize: 28,
    fontWeight: 'bold',
  },
  Text:{
    color: '#000',
  }
});

export default App;