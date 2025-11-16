import { View, Text, Button } from "react-native";
import React, { useEffect } from "react";
import { consolepro } from "./Provider/Messageconsolevalidationprovider/Consoleprovider";
import { useState } from "react";

export default function reactnative() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState(100);

  // useEffect(()=>{
  //     console.warn('data is updated')
  // },[count,data])
  // useEffect(()=>{
  //     console.warn('count is updated')
  // },[count])
  return (
    <View>
      {/* <Text>count {count}</Text>
      <Text>data {data}</Text> */}
      <Text> as a component didmount</Text>

      <Button
        title="update count"
        onPress={() => {
          setCount(count + 1);
        }}
      />
      <Button
        title="update data"
        onPress={() => {
          setData(data + 1);
        }}
      />
      <User info={(count, data)} />
    </View>
  );
}

const User = (props) => {
  // console.warn(props)
  useEffect(() => {
    console.warn("call when data comes ");
  }, [props.info.data]);
  return (
    <View>
      <Text>count: {props.info.count}</Text>
      <Text>data: {props.info.data}</Text>
    </View>
  );
};
