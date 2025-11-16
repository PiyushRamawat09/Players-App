import React, { Component } from "react";
//import { Platform, StyleSheet, Text, View,console,TouchableOpacity } from 'react-native';
import {
  Text,
  View,
  StyleSheet,
  Image,
  BackHandler,
  Modal,
  Alert,
  Keyboard,
  TextInput,
  SafeAreaView,
  StatusBar,
  TouchableOpacity,
  FlatList,
  ScrollView,
  ImageBackground,
} from "react-native";

import {
  config,
  CommonButton,
  msgProvider,
  localStorage,
  apifuntion,
  msgText,
  msgTitle,
  consolepro,
  Lang_chg,
  Font,
  Colors,
  mobileH,
  mobileW,
  localimag,
} from "./Provider/utilslib/Utils";

import Video from "react-native-video";
import MediaControls, { PLAYER_STATES } from "react-native-media-controls";

export default class Video_play extends Component {
  constructor(props) {
    super(props);
    this.state = {
      video: this.props.route?.params?.video,
      thumbnail_img: this.props.route?.params?.thumbnail_img,
      currentTime: 0,
      duration: 0,
      isFullScreen: false,
      isLoading: true,
      paused: false,
      playerState: PLAYER_STATES.PLAYING,
      screenType: "contain",
    };

    console.disableYellowBox = true;
  }
  componentDidMount = () => {
    consolepro.consolelog("video", this.state.video);
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener("hardwareBackPress", this.goBack)
    );
  };
  goBack = () => {
    // if(this.state.page_name=='MeditationDetail'){
    //     this.props.navigation.navigate("VideoDetail",{
    //         "category_id":this.state.category_id,'count':this.state.count,user_id:this.state.user_id,

    // })

    // }
    this.props.navigation.goBack();
  };

  //Handler for change in seekbar
  onSeek = (seek) => {
    this.videoPlayer.seek(seek);
  };

  //Handler for Video Pause
  onPaused = (playerState) => {
    this.setState({
      paused: !this.state.paused,
      playerState,
    });
  };

  //Handler for Replay
  onReplay = () => {
    this.setState({ playerState: PLAYER_STATES.PLAYING });
    this.videoPlayer.seek(0);
  };

  // Video Player will continue progress even if the video already ended
  onProgress = (data) => {
    const { isLoading, playerState } = this.state;

    if (!isLoading && playerState !== PLAYER_STATES.ENDED) {
      this.setState({ currentTime: data.currentTime });
    }
  };

  onLoad = (data) =>
    this.setState({ duration: data.duration, isLoading: false });

  onLoadStart = (data) => this.setState({ isLoading: true });

  onEnd = () => this.setState({ playerState: PLAYER_STATES.ENDED });

  onError = () => alert("Something Wrong!! ", error);

  exitFullScreen = () => {
    alert("Exit full screen");
  };

  enterFullScreen = () => {
    alert("entered full screen");
  };

  onFullScreen = () => {
    if (this.state.screenType == "contain")
      this.setState({ screenType: "cover" });
    else this.setState({ screenType: "contain" });
  };
  renderToolbar = () => (
    <View>
      <Text>Video Streaming Example </Text>
    </View>
  );

  onSeeking = (currentTime) => this.setState({ currentTime });

  render() {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.black_color }}>
        {/* <View style={{ backgroundColor: Colors.app_color, width: '100%', borderBottomColor:Colors.whiteColor,
                borderBottomWidth:mobileW*1/100 }}>
    <TouchableOpacity activeOpacity={0.9}
        onPress={() => { this.props.navigation.goBack() }}
        style={{
            width: mobileH * 10 / 100,
            height: mobileH * 5 / 100,
            marginBottom: mobileW * 2 / 100,
            marginTop: mobileW * 2 / 100,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: mobileW * 85 / 100,
        }}>
        <Image style={{ width: mobileW * 6 / 100, height: mobileW * 6 / 100,  }}
            source={localimag.back}></Image>
    </TouchableOpacity>
</View> */}
        {/* <TouchableOpacity
          onPress={() => {
             
               this.goBack()
          
            
          }}
          style={{
            flexDirection: 'row',
            height: (mobileW * 14) / 100,
            width: (mobileW * 14) / 100,
           marginTop: (mobileW * 1) / 100,
           marginBottom: (mobileW * 2.5) / 100,
           marginLeft:mobileW*4/100,
          }}>
          <Image
            style={{
              height: (mobileW * 7) / 100,
              width: (mobileW * 7) / 100,
              resizeMode: 'contain',
            }}
            source={localimag.back}></Image>
        </TouchableOpacity> */}
        <View
          style={{
            paddingTop: 5,
            paddingBottom: 5,
            backgroundColor: Colors.theme_color,
            width: mobileW,
            flexDirection: "row",
            alignItems: "center",
          }}
        >
          <TouchableOpacity
            style={{
              height: (mobileW * 12) / 100,
              width: (mobileW * 12) / 100,
              justifyContent: "center",
              alignItems: "center",
            }}
            activeOpacity={0.8}
            onPress={() => {
              this.props.navigation.goBack();
            }}
          >
            <Image
              source={localimag.back}
              style={{
                height: (mobileW * 5) / 100,
                width: (mobileW * 5) / 100,
              }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>

        <View
          resizeMode="cover"
          // source={{uri:this.state.thumbnail_img}}
          style={styles.container}
        >
          <Video
            ignoreSilentSwitch={"ignore"}
            style={styles.mediaPlayer}
            // audioOnly={true}
            onEnd={this.onEnd}
            onLoad={this.onLoad}
            onLoadStart={this.onLoadStart}
            onProgress={this.onProgress}
            paused={this.state.paused}
            ref={(videoPlayer) => (this.videoPlayer = videoPlayer)}
            resizeMode={this.state.screenType}
            onFullScreen={this.state.isFullScreen}
            source={{ uri: config.img_url4 + this.state.video }}
            repeat={false}
            controls={false}
            volume={20}
          />
          <MediaControls
            duration={this.state.duration}
            isLoading={this.state.isLoading}
            mainColor="#333"
            onFullScreen={this.onFullScreen}
            onPaused={this.onPaused}
            onReplay={this.onReplay}
            onSeek={this.onSeek}
            onSeeking={this.onSeeking}
            playerState={this.state.playerState}
            progress={this.state.currentTime}
            toolbar={this.renderToolbar()}
          />
        </View>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    width: (mobileW * 90) / 100,
    height: (mobileH * 80) / 100,
    alignSelf: "center",
    //    marginTop:mobileH*25/100,
    //    flex:1
  },
  toolbar: {
    marginTop: 30,
    // backgroundColor: 'white',
    padding: 10,
    borderRadius: 5,
  },
  mediaPlayer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    // backgroundColor: 'black',
    justifyContent: "center",
  },
});
