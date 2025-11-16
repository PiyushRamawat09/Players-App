import React, { Component } from "react";
import {
  View,
  Dimensions,
  Modal,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  Text,
  SafeAreaView,
} from "react-native";
import { Colors, Font, config, Lang_chg, mobileW } from "../utilslib/Utils";
const screenHeight = Math.round(Dimensions.get("window").height);
const screenWidth = Math.round(Dimensions.get("window").width);

export default class Cameragallery extends Component {
  render() {
    return (
      <Modal
        animationType="slide"
        transparent={true}
        visible={this.props.mediamodal}
        onRequestClose={() => {
          this.setState({ modalVisible: false });
        }}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "#00000030",
            alignItems: "center",
          }}
        >
          <View
            style={{ position: "absolute", bottom: 25, width: screenWidth }}
          >
            <View
              style={{
                backgroundColor: Colors.whiteColor,
                borderRadius: 15,
                width: "94%",
                paddingVertical: (mobileW * 3) / 100,
                alignSelf: "center",
              }}
            >
              <View>
                <Text
                  style={{
                    color: Colors.black_color,
                    fontSize: (mobileW * 3.8) / 100,
                    alignSelf: "center",
                    fontFamily: Font.FontMedium,
                  }}
                >
                  {Lang_chg.select_option_txt[config.language]}
                </Text>
              </View>
              <View
                style={{
                  borderBottomColor: Colors.greyColor,
                  borderBottomWidth: 0.5,
                  marginTop: 10,
                }}
              ></View>
              <TouchableOpacity
                onPress={() => {
                  this.props.Camerapopen();
                }}
              >
                <Text
                  style={{
                    color: Colors.black_color,
                    fontSize: (mobileW * 3.8) / 100,
                    alignSelf: "center",
                    fontFamily: Font.FontSemiBold,
                    marginTop: 15,
                  }}
                >
                  {Lang_chg.MediaCamera[config.language]}
                </Text>
              </TouchableOpacity>
              <View
                style={{
                  borderBottomColor: Colors.greyColor,
                  borderBottomWidth: 0.5,
                  marginTop: 10,
                }}
              ></View>
              <TouchableOpacity
                onPress={() => {
                  this.props.Galleryopen();
                }}
              >
                <Text
                  style={{
                    color: Colors.black_color,
                    fontSize: (mobileW * 3.8) / 100,
                    alignSelf: "center",
                    fontFamily: Font.FontSemiBold,
                    marginTop: 15,
                  }}
                >
                  {Lang_chg.Mediagallery[config.language]}
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                marginTop: (mobileW * 5) / 100,
                alignSelf: "center",
                borderRadius: 15,
                backgroundColor: Colors.whiteColor,
                width: "94%",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <TouchableOpacity
                onPress={() => {
                  this.props.Canclemedia();
                }}
                style={{
                  alignSelf: "center",
                  width: "94%",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingVertical: (screenWidth * 3.5) / 100,
                }}
              >
                <Text
                  style={{
                    fontFamily: Font.FontSemiBold,
                    fontSize: (mobileW * 3.8) / 100,
                    color: Colors.redColor,
                  }}
                >
                  {Lang_chg.cancelmedia[config.language]}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    position: "absolute",
    justifyContent: "center",
    backgroundColor: "#00000040",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },

  activityIndicatorWrapper: {
    height: 80,
    width: 80,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
    borderRadius: 6,
    justifyContent: "space-around",
    alignItems: "center",
    alignSelf: "center",
  },
});
