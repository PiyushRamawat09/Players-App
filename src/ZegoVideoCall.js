import React, { Component } from 'react';
import {
  PermissionsAndroid,
  valumekey,
  Text,
  View,
  Image,
  Platform,
  Modal,
  Alert,
  StyleSheet,
  BackHandler,
  FlatList,
  TextInput,
  StatusBar,
  KeyboardAvoidingView,
  Dimensions,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
  Linking,
} from 'react-native';
import ZegoUIKitPrebuiltCall, {
  ONE_ON_ONE_VIDEO_CALL_CONFIG,
} from '@zegocloud/zego-uikit-prebuilt-call-rn';
import Sound from 'react-native-sound';
import {
  Lang_chg,
  Colors,
  mobileH,
  mobileW,
  consolepro,
  Font,
  localimag,
  config,
  localStorage,
  msgProvider,
  apifuntion,
  msgText,
} from './Provider/utilslib/Utils';
export class ZegoVideoCall extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  mySound;
  constructor(props) {
    super(props);
    this.state = {
      userId: this.props.route?.params?.userId,
      status: this.props.route?.params?.status,
      callID: this.props.route?.params?.callID,
      OtherUserId: this.props.route?.params?.OtherUserId,
      video_call_id: this.props.route?.params?.video_call_id,
      proposal_id: this.props.route?.params?.proposal_id,
      user_name: this.props.route?.params?.user_name,
      isJoined: false, // Flag to track if the user has joined the call
      userId11: String(Math.floor(Math.random() * 100)),
      callModalVisible: false,
      other_user_image: '',

      startTime: null,
      endTime: null,
    };

    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  componentDidMount() {
    this.focusListener = this.props.navigation.addListener('focus', () => {
      this.setState({
        userId: this.props?.route?.params?.userId,
        status: this.props?.route?.params?.status,
        callID: this.props?.route?.params?.callID,
        OtherUserId: this.props?.route?.params?.OtherUserId,
        video_call_id: this.props?.route?.params?.video_call_id,
        user_name: this.props?.route?.params?.user_name,
      });
    });
    // consolepro.consolelog('hello111 Zego', this.state.callID);
    // consolepro.consolelog('userId', this.state.userId);
    // consolepro.consolelog('OtherUserId', this.state.OtherUserId);
    // consolepro.consolelog('status', this.state.status);
    // consolepro.consolelog('proposal_id', this.state.proposal_id);
    if (this.state.status == 'user') {
      setTimeout(() => {
        this.joinUser();
      }, 300);
    }

    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );
  }

  componentWillUnmount() {
    // this.mySound.stop(() => {
    //   consolepro.consolelog("I am stop");
    // });
    // this.EndCall();
  }

  // joinUser() {
  //   let url = config.baseURL + 'video_call';
  //   consolepro.consolelog('url', url);
  //   var data = new FormData();
  //   data.append('user_id', this.state.userId);
  //   data.append('other_user_id', this.state.OtherUserId);
  //   data.append('unique_id', this.state.callID);
  //   consolepro.consolelog('data', data);

  //   apifuntion
  //     .postApi(url, data, 1)
  //     .then(obj => {
  //       consolepro.consolelog('sucess response --->', obj);

  //       if (obj.success == true) {
  //         this.setState({
  //           video_call_id: obj.video_call_id,
  //           startTime: new Date(),
  //         });
  //         // if (this.state.status == "otheruser") {
  //         //   this.setState({ callModalVisible: true });
  //         //   setTimeout(() => {
  //         //     this.PlayDanger();
  //         //   }, 300);
  //       } else {
  //         if (obj.decode_status == 101) {
  //           msgProvider.toast(obj.msg[config.language], 'center');
  //           this.props.navigation.navigate('Login');
  //         } else {
  //           if (obj.active_status == 0) {
  //             config.checkUserDeactivate(this.props.navigation);
  //             return false;
  //           } else {
  //             // setTimeout(() => {
  //             //   msgProvider.toast(obj.msg[config.language], "center");
  //             //   return false;
  //             // }, 300);
  //           }
  //         }
  //         return false;
  //       }
  //     })
  //     .catch(error => {
  //       consolepro.consolelog('-- error -- ' + error);
  //     });
  // }

  joinUser() {
    let url = config.baseURL + 'video_chat_start_call.php';
    consolepro.consolelog('url', url);
    var data = new FormData();
    // data.append('user_id', this.state.userId);
    // data.append('other_user_id', this.state.OtherUserId);
    // data.append('unique_id', this.state.callID);

    data.append('user_id', this.state.userId);
    data.append('other_user_id', this.state.OtherUserId);
    data.append('proposal_id', this.state.proposal_id);
    data.append('unique_id', this.state.callID);
    consolepro.consolelog('data', data);

    apifuntion
      .postApi(url, data, 1)
      .then(obj => {
        consolepro.consolelog('sucess response --->', obj);

        if (obj.success == true) {
          this.setState({
            video_call_id: obj.video_call_id,
          });
          consolepro.consolelog('response of video call start', obj);
          var video_data = obj.video_data;
          var room_id = '';
          var token = '';
          var video_call_id = '';
          // if (obj.notification_arr != 'NA') {
          //  notification.notification_arr(obj.notification_arr)
          // }
          if (video_data != 'NA') {
            room_id = video_data.room_id;
            token = video_data.token;
            video_call_id = video_data.video_call_id;
            consolepro.consolelog('room_id', room_id);
            consolepro.consolelog('token', token);
            consolepro.consolelog('other_user_id', this.state.player_id);
            consolepro.consolelog('video_call_id', video_call_id);
          }
        } else {
          if (obj.decode_status == 101) {
            msgProvider.toast(obj.msg[config.language], 'center');
            this.props.navigation.navigate('Login');
          } else {
            if (obj.active_status == 0) {
              config.checkUserDeactivate(this.props.navigation);
              return false;
            } else {
              // setTimeout(() => {
              //   msgProvider.toast(obj.msg[config.language], "center");
              //   return false;
              // }, 300);
            }
          }
          return false;
        }
      })
      .catch(error => {
        consolepro.consolelog('-- error -- ' + error);
      });
  }

  handleBackPress = () => {
    return true;
  };

  async EndCall() {
    let url = config.baseURL + 'video_call_end';
    consolepro.consolelog('url', url);

    const endTime = new Date();
    const callDuration = (endTime - this.state.startTime) / 1000;
    console.log('Call Duration:', callDuration, 'seconds');

    var data = new FormData();

    data.append('user_id', this.state.userId);
    data.append('video_call_id', this.state.video_call_id);
    data.append('call_duration', callDuration);
    consolepro.consolelog('data', data);

    apifuntion
      .postApi(url, data, 0)
      .then(obj => {
        consolepro.consolelog('Success response --->', obj);

        if (obj.success === true) {
          if (user_type == 2) {
            this.props.navigation.navigate('TeamHome');
          } else {
            this.props.navigation.navigate('PlayerHome');
          }
        } else {
          if (obj.decode_status === 101) {
            msgProvider.toast(obj.msg[config.language], 'center');
            this.props.navigation.navigate('Login');
          } else {
            if (obj.active_status === 0) {
              config.checkUserDeactivate(this.props.navigation);
              return false;
            } else {
              setTimeout(() => {
                clearInterval(this.myInterval);
              }, 500);
            }
          }
          return false;
        }
      })
      .catch(error => {
        consolepro.consolelog('-- error -- ' + error);
      });
  }

  PlayDanger = () => {
    this.mySound = new Sound(
      require('./Icons/sounds/calling_tune.mp3'),
      (error, _sound) => {
        if (error) {
          return;
        } else {
          this.mySound.play(() => {
            consolepro.consolelog('Danger');
          });

          this.myInterval = setInterval(() => {
            this.mySound.play(() => {
              consolepro.consolelog('Dangerplay');
            });
          }, 5000);
        }
      },
    );
  };

  render() {
    return (
      <View style={styles.container}>
        <StatusBar
          hidden={false}
          // translucent={false}
          barStyle="light-content"
          networkActivityIndicatorVisible={true}
          // backgroundColor={Colors.statusbarcolor}
          translucent
          backgroundColor="transparent"
        />

        <ZegoUIKitPrebuiltCall
          appID={'APP_ID'} //live
          appSign={`APP_SIGN_ID`}
          userID={this.state.userId11}
          userName={'u_' + this.state.userId11}
          callID={this.state.callID.toString()}
          config={{
            ...ONE_ON_ONE_VIDEO_CALL_CONFIG,

            onOnlySelfInRoom: () => {
              setTimeout(() => {
                this.EndCall();
              }, 700);
            },
            onHangUp: () => {
              setTimeout(() => {
                this.EndCall();
              }, 700);
            },
          }}
        />
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ZegoVideoCall;
