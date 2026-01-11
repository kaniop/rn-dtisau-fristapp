import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";


export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={styles.welcomeText}>welcome to the app.</Text>
      <Text style={styles.helloWorldText}>hello world.</Text>
      <Text style={styles.locationText}>bangkok thailand.</Text>

      <Link href="/about">
        <Text style={styles.linkText}>About</Text>
      </Link>
    </View>
  );
}


//--------------------------------------------------------------------------------

const styles = StyleSheet.create({
  welcomeText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "red",
    //ex: 1,
    //stifyContent: "center",
    //ignContent: "center",
  },
  helloWorldText: {
    fontSize: 16,
    color: "blue"
  },
  locationText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "red"
  },
  linkText: {
    borderWidth: 5,
    borderColor: "purple",
    paddingHorizontal: 10,
    paddingVertical: 20,
    
    
  }

});

