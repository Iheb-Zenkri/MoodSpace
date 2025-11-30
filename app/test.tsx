import React, { useEffect, useState } from "react";
import { View, Text, Button } from "react-native";

const HomeScreen = () => {
  const [message, setMessage] = useState("");

  // 1️⃣ Place useEffect inside the component
  useEffect(() => {
    fetchMessage();
  }, []); // Empty array = run once when component mounts

  // 2️⃣ Define the function inside the component (or outside if you want)
  const fetchMessage = async () => {
    try {
      const response = await fetch("http://10.0.2.2:8000/hello");
      const data = await response.json();
      setMessage(data.message);
      console.log("Backend says:", data.message);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>{message || "Loading..."}</Text>
      <Button title="Fetch Again" onPress={fetchMessage} />
    </View>
  );
};

export default HomeScreen;
