import React, {Component} from 'react';
import {
  Text,
  StyleSheet,
  Dimensions,
  valumekey,
  View,
  KeyboardAvoidingView,
  Image,
  Alert,
  TouchableOpacity,
  BackHandler,
  SafeAreaView,
  StatusBar,
  ImageBackground,
  TextInput,
  Keyboard,
  FlatList,
  Platform,
  TouchableWithoutFeedback,
  Modal,
} from 'react-native';
import {
  config,
  Cameragallery,
  mediaprovider,
  firebaseprovider,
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
  notification,
} from './Provider/utilslib/Utils';

import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import LinearGradient from 'react-native-linear-gradient';
// import { Modal } from 'react-native-paper';
import MediaControls, {PLAYER_STATES} from 'react-native-media-controls';
import {createThumbnail} from 'react-native-create-thumbnail';
import {RNCamera} from 'react-native-camera';
import CountDown from 'react-native-countdown-component';
const screenWidth = Math.round(Dimensions.get('window').width);
const screenHeight = Math.round(Dimensions.get('window').height);
const flashModeOrder = {
  off: 'torch',
  on: 'torch',
  auto: 'torch',
  torch: 'off',
};

const wbOrder = {
  auto: 'sunny',
  sunny: 'cloudy',
  cloudy: 'shadow',
  shadow: 'fluorescent',
  fluorescent: 'incandescent',
  incandescent: 'auto',
};

const landmarkSize = 2;
export default class SignupStep5CProfile extends Component {
  _didFocusSubscription;
  _willBlurSubscription;
  constructor(props) {
    super(props);
    this.state = {
      mediamodal: false,
      imagefile: '',
      imagefile1: '',
      AddMore: false,
      media_type: 1, // 1-image 2-video

      cameragallerymodal: false,

      videomodal: false,
      image_type: '',
      phone_code: '01',
      qualification_modal: false,
      age_modal: false,
      //video show================
      address: '',
      currentTime: 0,
      duration: 0,
      isFullScreen: false,
      isLoading: true,
      paused: false,
      videomodalopen: false,
      status: true,
      playerState: PLAYER_STATES.PLAYING,
      screenType: 'content',

      volumesound: valumekey,
      repeatvedio: false,
      //=======end
      btn_flse: true,

      checked: 0,
      checkedSize: 0,
      legaly_authorized: 0,
      mediamodal: false,
      year: '',
      user_id: '',
      job_title: '',
      description: '',
      transport_facility: '',
      qualification: '',
      job_location: '',
      job_type: '',
      company_website: '',
      post_image: 'NA',
      post_video: 'NA',
      new_video: '',

      isRecording: false,

      thumbnailimage: '',
      newcameramodal: false,
      flash: 'off',
      isConnected: true,
      loading: false,
      zoom: 0,
      autoFocus: 'on',
      autoFocusPoint: {
        normalized: {x: 0.5, y: 0.5}, // normalized values required for autoFocusPointOfInterest
        drawRectPosition: {
          x: Dimensions.get('window').width * 0.5 - 32,
          y: Dimensions.get('window').height * 0.5 - 32,
        },
      },
      depth: 0,
      type: 'back',
      whiteBalance: 'auto',
      ratio: '16:9',
      secondtime: 0,
      showrecording: true,
      conuntshow: false,
      thumbnailimage: false,
      cameraon: false,
      recordOptions: {
        mute: false,
        maxDuration: 60,

        quality: RNCamera.Constants.VideoQuality['480p'],
      },
      isRecording: false,
      canDetectFaces: false,
      canDetectText: false,
      canDetectBarcode: false,
      faces: [],
      textBlocks: [],
      barcodes: [],
      Videogallerypic: true,
      //================//  copy end video show================
      video: '',
      image: '',
      mediaArr: '',
      title: '',
      message: '',
      types: '',
      user_id: '',
      user_type: '',
    };
    this._didFocusSubscription = props.navigation.addListener(
      'focus',
      payload =>
        BackHandler.addEventListener('hardwareBackPress', this.handleBackPress),
    );
  }

  async componentDidMount() {
    this._willBlurSubscription = this.props.navigation.addListener(
      'blur',
      payload =>
        BackHandler.removeEventListener(
          'hardwareBackPress',
          this.handleBackPress,
        ),
    );
    let result = localStorage.getItemObject('user_arr');
    if (result != null) {
      this.setState({user_id: result.user_id, user_type: result.user_type});
    }
  }
  handleBackPress = () => {
    Alert.alert(
      Lang_chg.go_back_txt[config.language],
      Lang_chg.do_you_want_goback_txt[config.language],
      [
        {
          text: Lang_chg.no_txt[config.language],
          onPress: () => consolepro.consolelog('Cancel Pressed'),
        },
        {
          text: Lang_chg.yes_txt[config.language],
          onPress: () =>
            this.props.navigation.navigate('Login', {
              type: this.state.user_type,
            }),
        },
      ],
      {
        cancelable: false,
      },
    ); // works best when the goBack is async
    return true;
  };
  // ============== for Video function start==========
  Cameravideopopen = () => {
    //   alert('hello')
    // if(this.state.count<10){
    this.setState({
      cameragallerymodal: false,
      media_type: 2,
      newcameramodal: true,
      post_image: 'NA',
      thumbnailimage: 'NA',
      showrecording: true,
    });
    // }else{
    //     alert('cant insert more then 10')
    //   }

    // console.log('camerares==', res)
    // this.state.imagedata[this.state.selectedIndex].imagefile = obj.path;
    // this.state.imagedata[this.state.selectedIndex].status = true;
    // this.setState({ imagedata: this.state.imagedata });
    // this.setState({ mediamodal: false })
  };

  Galleryvideoopen = async () => {
    // if(this.state.count<10){
    mediaprovider
      .launchGelleryvideo(true)
      .then(res => {
        this.setState({Videogallerypic: true});
        consolepro.consolelog('Galleryvideoopen', res);
        if (res.duration > 10000) {
          msgProvider.toast(msgText.video_len_check[config.language], 'center');
          return false;
        }
        this.setState({
          cameragallerymodal: false,
          media_type: 2,
          post_video: res.path,
          cameraon: true,
          res: res,
          post_image: res.path,
          image_type: 1,
          count: this.state.count + 1,
        });
        // ===== for upload array image=======
        // console.log("selectedIndex", this.state.selectedIndex);
        // this.state.imagedata[this.state.selectedIndex].imagefile = res.path;
        // this.state.imagedata[this.state.selectedIndex].status = true;
        // console.log("this.state.imagedata", this.state.imagedata);
        // this.setState({ imagedata: this.state.imagedata, check_image: true });
        // this.setState({ mediamodal: false })

        // ===== for upload array image=======

        createThumbnail({
          url: res.path,
          // timeStamp: 10000,
        }).then(async pathimage => {
          consolepro.consolelog('I am in createThumbnail');
          consolepro.consolelog('thumb1', pathimage);
          consolepro.consolelog('thumb', pathimage.path);
          this.setState({imagefile: pathimage.path});

          // let media_arr=this.state.mediaArr
          // consolepro.consolelog('media_arr',media_arr)
          // media_arr.push({image:pathimage.path,
          //                 media_status:1,
          //                 video: res.path,
          //             })
          this.setState({post_video: res.path, post_image: pathimage.path});
          // this.upload_video()
          // consolepro.consolelog('mediaArr',this.state.mediaArr)
          // consolepro.consolelog('count',this.state.count)
        });
      })
      .catch(error => {
        this.setState({cameragallerymodal: false});
      });
    consolepro.consolelog('sadad post image', this.state.post_image);
    consolepro.consolelog('sadad post video', this.state.post_video);
    // }else{
    //     alert('cant insert more then 10')
    //   }
  };
  // ==============Video function end==========

  falsestatus = () => {};
  toggleFacing() {
    this.setState({
      type: this.state.type === 'back' ? 'front' : 'back',
    });
  }

  toggleFlash() {
    this.setState({
      flash: flashModeOrder[this.state.flash],
    });
    consolepro.consolelog('fjkdgdshf', flashModeOrder[this.state.flash]);
  }

  toggleWB() {
    this.setState({
      whiteBalance: wbOrder[this.state.whiteBalance],
    });
  }

  toggleFocus() {
    this.setState({
      autoFocus: this.state.autoFocus === 'on' ? 'off' : 'on',
    });
  }
  touchToFocus(event) {
    const {pageX, pageY} = event.nativeEvent;
    const screenWidth = Dimensions.get('window').width;
    const screenHeight = Dimensions.get('window').height;
    const isPortrait = screenHeight > screenWidth;

    let x = pageX / screenWidth;
    let y = pageY / screenHeight;
    // Coordinate transform for portrait. See autoFocusPointOfInterest in docs for more info
    if (isPortrait) {
      x = pageY / screenHeight;
      y = -(pageX / screenWidth) + 1;
    }

    this.setState({
      autoFocusPoint: {
        normalized: {x, y},
        drawRectPosition: {x: pageX, y: pageY},
      },
    });
  }

  zoomOut() {
    this.setState({
      zoom: this.state.zoom - 0.1 < 0 ? 0 : this.state.zoom - 0.1,
    });
  }

  zoomIn() {
    this.setState({
      zoom: this.state.zoom + 0.1 > 1 ? 1 : this.state.zoom + 0.1,
    });
  }

  setFocusDepth(depth) {
    this.setState({
      depth,
    });
  }

  takePicture = async function () {
    if (this.camera) {
      const data = await this.camera.takePictureAsync();
      console.warn('takePicture ', data);
    }
  };
  takeVideo = async () => {
    consolepro.consolelog('I am in take video');
    this.setState({conuntshow: true});
    const {isRecording} = this.state;
    if (this.camera && !isRecording) {
      try {
        const promise = this.camera.recordAsync(this.state.recordOptions);

        if (promise) {
          this.setState({isRecording: true});
          const data = await promise;
          console.warn('takeVideo', data);
          createThumbnail({
            url: data.uri,
            // timeStamp: 10000,
          }).then(async pathimage => {
            // this.uploadimage(response.uri,pathimage.path)

            //    this.uploadimage(data.uri,pathimage.path)
            this.setState({
              video: data.uri,
              newcameramodal: false,
              image: pathimage.path,
              showrecording: false,
              image_type: 1,
              media_type: 2,
              count: this.state.count + 1,
              post_image: pathimage.path,
              post_video: data.uri,
            });

            // let media_arr=this.state.mediaArr
            // consolepro.consolelog('media_arr',media_arr)
            // media_arr.push({image:pathimage.path,
            //                 media_status:1,
            //                 video: data.uri,
            //             })
            this.setState({
              // image: pathimage.path,
              // video: data.uri
              post_image: pathimage.path,
              post_video: data.uri,
            });
            // consolepro.consolelog('mediaArr',this.state.mediaArr)
            // consolepro.consolelog('count',this.state.count)
          });
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  toggle = value => () =>
    this.setState(prevState => ({[value]: !prevState[value]}));

  facesDetected = ({faces}) => this.setState({faces});

  renderFace = ({bounds, faceID, rollAngle, yawAngle}) => (
    <View
      key={faceID}
      transform={[
        {perspective: 600},
        {rotateZ: `${rollAngle.toFixed(0)}deg`},
        {rotateY: `${yawAngle.toFixed(0)}deg`},
      ]}
      style={[
        styles.face,
        {
          ...bounds.size,
          left: bounds.origin.x,
          top: bounds.origin.y,
        },
      ]}>
      <Text style={styles.faceText}>ID: {faceID}</Text>
      <Text style={styles.faceText}>rollAngle: {rollAngle.toFixed(0)}</Text>
      <Text style={styles.faceText}>yawAngle: {yawAngle.toFixed(0)}</Text>
    </View>
  );

  renderLandmarksOfFace(face) {
    const renderLandmark = position =>
      position && (
        <View
          style={[
            styles.landmark,
            {
              left: position.x - landmarkSize / 2,
              top: position.y - landmarkSize / 2,
            },
          ]}
        />
      );
    return (
      <View key={`landmarks-${face.faceID}`}>
        {renderLandmark(face.leftEyePosition)}
        {renderLandmark(face.rightEyePosition)}
        {renderLandmark(face.leftEarPosition)}
        {renderLandmark(face.rightEarPosition)}
        {renderLandmark(face.leftCheekPosition)}
        {renderLandmark(face.rightCheekPosition)}
        {renderLandmark(face.leftMouthPosition)}
        {renderLandmark(face.mouthPosition)}
        {renderLandmark(face.rightMouthPosition)}
        {renderLandmark(face.noseBasePosition)}
        {renderLandmark(face.bottomMouthPosition)}
      </View>
    );
  }

  renderFaces = () => (
    <View style={styles.facesContainer} pointerEvents="none">
      {this.state.faces.map(this.renderFace)}
    </View>
  );
  renderLandmarks = () => (
    <View style={styles.facesContainer} pointerEvents="none">
      {this.state.faces.map(this.renderLandmarksOfFace)}
    </View>
  );

  renderTextBlocks = () => (
    <View style={styles.facesContainer} pointerEvents="none">
      {this.state.textBlocks.map(this.renderTextBlock)}
    </View>
  );

  renderTextBlock = ({bounds, value}) => (
    <React.Fragment key={value + bounds.origin.x}>
      <Text
        style={[
          styles.textBlock,
          {left: bounds.origin.x, top: bounds.origin.y},
        ]}>
        {value}
      </Text>
      <View
        style={[
          styles.text,
          {
            ...bounds.size,
            left: bounds.origin.x,
            top: bounds.origin.y,
          },
        ]}
      />
    </React.Fragment>
  );

  textRecognized = object => {
    const {textBlocks} = object;
    this.setState({textBlocks});
  };

  barcodeRecognized = ({barcodes}) => this.setState({barcodes});

  renderBarcodes = () => (
    <View style={styles.facesContainer} pointerEvents="none">
      {this.state.barcodes.map(this.renderBarcode)}
    </View>
  );

  renderBarcode = ({bounds, data, type}) => (
    <React.Fragment key={data + bounds.origin.x}>
      <View
        style={[
          styles.text,
          {
            ...bounds.size,
            left: bounds.origin.x,
            top: bounds.origin.y,
          },
        ]}>
        <Text style={[styles.textBlock]}>{`${data} ${type}`}</Text>
      </View>
    </React.Fragment>
  );

  renderRecording = () => {
    const {isRecording} = this.state;
    const backgroundColor = isRecording ? Colors.white_color : Colors.fontcolor;
    const action = isRecording ? this.stopVideo : this.takeVideo;
    const button = isRecording ? this.renderStopRecBtn() : this.renderRecBtn();
    return (
      <TouchableOpacity
        style={[
          styles.flipButton,
          {
            flex: 0.3,
            alignSelf: 'center',

            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: Colors.white_color,
          },
        ]}
        onPress={() => {
          action(), this.setState({btn_flse: !this.state.btn_flse});
        }}>
        {button}
      </TouchableOpacity>
    );
  };

  stopVideo = async () => {
    await this.camera.stopRecording();
    this.setState({isRecording: false, conuntshow: false});
    // this.upload_video()
  };

  renderRecBtn() {
    return <Text style={styles.flipText}> REC </Text>;
  }

  renderStopRecBtn() {
    return (
      <Text style={[styles.flipText, {color: Colors.black_color}]}> DONE </Text>
    );
  }

  renderCamera() {
    console.log('this.camera.', this.camera);
    console.log('this.state.autoFocus', this.state.autoFocus);
    const {canDetectFaces, canDetectText, canDetectBarcode} = this.state;

    const drawFocusRingPosition = {
      top: this.state.autoFocusPoint.drawRectPosition.y - 32,
      left: this.state.autoFocusPoint.drawRectPosition.x - 32,
    };
    if (this.state.showrecording == true) {
      return (
        <RNCamera
          ref={ref => {
            this.camera = ref;
          }}
          style={{
            flex: 1,
            justifyContent: 'space-between',
          }}
          type={this.state.type}
          flashMode={this.state.flash}
          autoFocus={this.state.autoFocus}
          autoFocusPointOfInterest={this.state.autoFocusPoint.normalized}
          zoom={this.state.zoom}
          whiteBalance={this.state.whiteBalance}
          ratio={this.state.ratio}
          focusDepth={this.state.depth}
          androidCameraPermissionOptions={{
            title: 'Permission to use camera',
            message: 'We need your permission to use your camera',
            buttonPositive: 'Ok',
            buttonNegative: 'Cancel',
          }}
          faceDetectionLandmarks={
            RNCamera.Constants.FaceDetection.Landmarks
              ? RNCamera.Constants.FaceDetection.Landmarks.all
              : undefined
          }
          onFacesDetected={canDetectFaces ? this.facesDetected : null}
          onTextRecognized={canDetectText ? this.textRecognized : null}
          onGoogleVisionBarcodesDetected={
            canDetectBarcode ? this.barcodeRecognized : null
          }>
          {/* <Loader loading={this.state.loading}/> */}
          <View style={StyleSheet.absoluteFill}>
            <View style={[styles.autoFocusBox, drawFocusRingPosition]} />
            <TouchableWithoutFeedback onPress={this.touchToFocus.bind(this)}>
              <View style={{flex: 1}} />
            </TouchableWithoutFeedback>
          </View>
          <View
            style={{
              //  flex: 0.3,
              paddingVertical: 10,

              flexDirection: 'row',
              justifyContent: 'space-between',
              marginHorizontal: 10,
              backgroundColor: 'transparent',
              width: (mobileW * 100) / 100,
            }}>
            <View
              style={{
                backgroundColor: 'transparent',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                paddingLeft: 10,
              }}>
              <TouchableOpacity
                style={[
                  {
                    alignSelf: 'center',
                    backgroundColor: 'white',
                    borderRadius: 10,
                    padding: 10,
                  },
                ]}
                onPress={() => {
                  this.setState({newcameramodal: false});
                }}>
                <Image
                  source={localimag.back}
                  style={{
                    alignSelf: 'center',
                    width: 20,
                    height: 20,
                    resizeMode: 'contain',
                    tintColor: 'black',
                  }}
                />

                {/* <Text style={[styles.flipText,]}> FLIP </Text> */}
              </TouchableOpacity>

              {this.state.conuntshow == true && (
                <View style={{alignSelf: 'center', paddingLeft: 10}}>
                  <CountDown
                    until={10}
                    size={11}
                    onFinish={() => {
                      this.stopVideo();
                    }}
                    digitStyle={{backgroundColor: '#FFF'}}
                    digitTxtStyle={{color: '#eb133a'}}
                    timeLabelStyle={{color: '#eb133a', fontSize: 1}}
                    timeToShow={['M', 'S']}
                    timeLabels={{m: 'min', s: 'sec'}}
                  />
                </View>
              )}
            </View>

            <View
              style={{
                backgroundColor: 'transparent',
                flexDirection: 'row',
                justifyContent: 'flex-end',
                paddingRight: 10,
              }}>
              {/* {this.state.btn_flse == true &&
                            <TouchableOpacity style={[styles.flipButton45, { borderWidth: 0, backgroundColor: 'white', borderRadius: 10, marginRight: 6, alignSelf: 'center' }]} onPress={this.toggleFacing.bind(this)}>
                                <Image style={{ height: mobileW * 7 / 100, width: mobileW * 7 / 100 }}
                                    source={localimag.camera_video} ></Image>
                            </TouchableOpacity>}
                        <TouchableOpacity style={[styles.flipButton45, { borderWidth: 0, backgroundColor: 'white', borderRadius: 10, alignSelf: 'center' }]} onPress={this.toggleFlash.bind(this)}>
                            <Image style={{ height: mobileW * 7 / 100, width: mobileW * 7 / 100 }}
                                source={this.state.flash == 'off' ? localimag.no_flash : localimag.flash} ></Image>
                        </TouchableOpacity> */}
              {this.state.btn_flse == true && (
                <TouchableOpacity
                  style={[
                    {
                      alignSelf: 'center',
                      backgroundColor: 'white',
                      borderRadius: 10,
                      padding: 10,
                      marginRight: 6,
                    },
                  ]}
                  onPress={this.toggleFacing.bind(this)}>
                  <Image
                    source={localimag.camera_video}
                    style={{
                      alignSelf: 'center',
                      width: 20,
                      height: 20,
                      resizeMode: 'contain',
                      tintColor: 'black',
                    }}
                  />
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[
                  {
                    alignSelf: 'center',
                    backgroundColor: 'white',
                    borderRadius: 10,
                    padding: 10,
                    marginRight: 6,
                  },
                ]}
                onPress={this.toggleFlash.bind(this)}>
                <Image
                  source={
                    this.state.flash == 'off'
                      ? localimag.no_flash
                      : localimag.flash
                  }
                  style={{
                    alignSelf: 'center',
                    width: 20,
                    height: 20,
                    resizeMode: 'contain',
                    tintColor: 'black',
                  }}
                />
              </TouchableOpacity>
            </View>
          </View>
          <View style={{bottom: 5}}>
            <View
              style={{
                height: 56,
                backgroundColor: 'transparent',
                flexDirection: 'row',
                alignSelf: 'center',
              }}>
              {this.renderRecording()}
            </View>
            {this.state.zoom !== 0 && (
              <Text style={[styles.flipText, styles.zoomText]}>
                Zoom: {this.state.zoom}
              </Text>
            )}
          </View>
          {!!canDetectFaces && this.renderFaces()}
          {!!canDetectFaces && this.renderLandmarks()}
          {!!canDetectText && this.renderTextBlocks()}
          {!!canDetectBarcode && this.renderBarcodes()}
        </RNCamera>
      );
    } else {
      return (
        <View style={{flex: 1, backgroundColor: 'white'}}>
          {/* <Loader loading={this.state.loading} /> */}
        </View>
      );
    }
  }

  //===================video function=========================//
  onLoad = data => this.setState({duration: data.duration, isLoading: false});

  onLoadStart = data => this.setState({isLoading: true});

  onEnd = () => {
    this.setState({
      playerState: PLAYER_STATES.PLAYING,
      currentTime: 0,
      paused: false,
    });

    this.setState({videomodal: false});
  };

  onError = () => alert('Oh! ', error);
  exitFullScreen = () => {
    alert('Exit full screen');
  };

  enterFullScreen = () => {};

  onFullScreen = () => {
    if (this.state.screenType == 'content')
      this.setState({screenType: 'cover', isFullScreen: true});
    else this.setState({screenType: 'content', isFullScreen: false});
  };

  onSeeking = currentTime => this.setState({currentTime});
  onReplay = () => {
    //Handler for Replay
    this.videoPlayer.seek(0);

    this.setState({
      playerState: PLAYER_STATES.PLAYING,
      currentTime: 0,
      volumesound: valumekey,
      repeatvedio: false,
      paused: false,
    });
  };

  onProgress = data => {
    const {isLoading, playerState} = this.state;
    // Video Player will continue progress even if the video already ended

    if (!isLoading && playerState !== PLAYER_STATES.ENDED) {
      this.setState({
        currentTime: data.currentTime,
      });
    }
  };
  onSeek = seek => {
    this.videoPlayer.seek(seek);
  };

  onPaused = playerState => {
    if (playerState == 1) {
      this.setState({
        paused: !this.state.paused,
        playerState,
        volumesound: 0,
      });
    } else {
      this.setState({
        paused: !this.state.paused,
        playerState,
        volumesound: valumekey,
      });
    }
    //Handler for Video Pause
  };
  startdate = () => {
    var firstvideo = 'yes';
    localStorage.setItemObject('firstvideo', firstvideo);
    this.props.navigation.navigate('Login');
  };

  //----------------------------function for open setting of this app in device for permission----------------

  open_settings = () => {
    Alert.alert(
      'Alert',
      'This app need permissions,Please allow it',
      [
        {
          text: 'Close',
          onPress: () => {
            consolepro.consolelog('nothing user cancle it ');
          },
          style: 'cancel',
        },

        {
          text: 'Open Settings',
          onPress: () => {
            Linking.openSettings();
          },
        },
      ],
      {cancelable: false},
    );
  };

  //-----------------for camera open----------------------
  Camerapopen = async () => {
    mediaprovider
      .launchCamera(true)
      .then(res => {
        console.log('camerares', res);
        this.setState({
          media_type: 1,
          cameragallerymodal: false,
          post_image: res.path,
        });
      })
      .catch(error => {
        this.setState({cameragallerymodal: false});
        consolepro.consolelog(' camera error ', error);
        if (config.device_type == 'ios') {
          if (
            error ==
            'Error: Cannot access images. Please allow access if you want to be able to select images.'
          ) {
            consolepro.consolelog('i am here ');
            setTimeout(() => {
              this.open_settings();
            }, 1000);
          }
        } else {
          if (error == 'Error: Required permission missing') {
            this.open_settings();
          }
        }
      });
  };

  //-----------------------------function to access images from gallery

  Galleryopen = () => {
    mediaprovider
      .launchGellery(true)
      .then(res => {
        console.log('camerares', res);
        this.setState({
          media_type: 1,
          cameragallerymodal: false,
          post_image: res.path,
        });
      })
      .catch(error => {
        this.setState({cameragallerymodal: false});
        consolepro.consolelog('gallery error', error);
        if (config.device_type == 'ios') {
          if (
            error ==
            'Error: Cannot access images. Please allow access if you want to be able to select images.'
          ) {
            consolepro.consolelog('i am here ');
            setTimeout(() => {
              this.open_settings();
            }, 1000);
          }
        } else {
          if (error == 'Error: Required permission missing') {
            this.open_settings();
          }
        }
      });
  };

  //----------------------------function for open setting of this app in device for permission----------------

  continueToNextStep = async () => {
    consolepro.consolelog('I am in continue function');
    let {title, message, mediaArr, post_image, post_video, media_type} =
      this.state;
    consolepro.consolelog({
      title,
      message,
      mediaArr,
      post_image,
      post_video,
      media_type,
    });

    var send_types = [];

    let arr1 = [];
    if (post_image != 'NA') {
      var data = '';

      if (media_type == 1) {
        data = {media_type: media_type, video: 'NA', image: post_image};
      } else {
        data = {media_type: media_type, video: post_video, image: post_image};
      }
      if (mediaArr == '') {
        consolepro.consolelog('I am in if 233');
        arr1.push(data);
        this.setState({mediaArr: arr1});
      } else {
        consolepro.consolelog('I am in else 237');
        mediaArr.push(data);
        this.setState({mediaArr: mediaArr});
        consolepro.consolelog('mediaArr', mediaArr);
      }
      //  mediaArr.push(data)

      //  var m_arr= mediaArr.push(data);
      consolepro.consolelog('mediaArrrrrrrrrrrrrrrrrr', mediaArr);

      for (let i = 0; i < arr1.length; i++) {
        send_types.push(arr1[i].media_type);
      }
      let types = '';
      types = send_types.join(',');
      consolepro.consolelog('send_types', types);
      this.setState({types: types, mediaArr: arr1});
    }
    this.continuefinal();
  };

  continuefinal = async () => {
    consolepro.consolelog('I am in continue function');

    let {title, message, mediaArr, post_image, post_video, types} = this.state;
    consolepro.consolelog({title, message, mediaArr});
    var send_media_types = [];
    var send_media_titles = [];
    var send_media_message = [];

    let data1 = this.state.mediaArr;
    for (let i = 0; i < data1.length; i++) {
      send_media_types.push(data1[i].media_type);
      send_media_titles.push(data1[i].title);
      send_media_message.push(data1[i].message);
    }

    consolepro.consolelog('send_media_types', send_media_types.join(','));

    if (mediaArr == '' || mediaArr.length == 0) {
      msgProvider.toast(msgText.emptyimageandvideo[config.language], 'center');
      return false;
    }
    //  if (title == '') {
    //   msgProvider.toast(msgText.emptytitle[config.language], 'center')
    //   return false
    //  }
    //  if (message == '') {
    //   msgProvider.toast(msgText.emptyMessage[config.language], 'center')
    //   return false
    //  }

    let user_id = await localStorage.getItemString('user_id');
    let url = config.baseURL + 'signup_step5.php';
    var data = new FormData();
    data.append('user_id', user_id);
    data.append('player_title', send_media_titles.join(','));
    data.append('player_description', send_media_message.join(','));
    data.append('type', send_media_types.join(','));
    for (let i = 0; i < mediaArr.length; i++) {
      if (mediaArr[i].media_type == 1) {
        data.append('image_thum[]', {
          uri: mediaArr[i].image,
          type: 'image/jpg', // or photo.type
          name: 'image.jpg',
        });
      } else {
        data.append('image_thum[]', {
          uri: mediaArr[i].image,
          type: 'image/jpg', // or photo.type
          name: 'image.jpg',
        });
        data.append('video_file[]', {
          uri: mediaArr[i].video,
          name: 'video.mp4',
          type: 'video/mp4',
        });
      }
    }

    consolepro.consolelog('data', data);
    consolepro.consolelog('url', url);
    // return false;
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('user_arr', obj);
        if (obj.success == 'true') {
          var user_arr = obj.user_details;
          var user_id = user_arr.user_id;

          setTimeout(() => {
            firebaseprovider.firebaseUserCreate();
            firebaseprovider.getMyInboxAllData();
          }, 1500);
          var profile_complete = user_arr.profile_complete;
          localStorage.setItemObject('user_arr', user_arr);
          this.props.navigation.navigate('SignupStep6BuySubscription', {
            pagenev: 0,
          });
        } else {
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
      });
  };

  continueOne = async () => {
    consolepro.consolelog('I am in continue one function');

    let {title, message, mediaArr, post_image, post_video, types} = this.state;
    consolepro.consolelog({title, message, mediaArr});
    var send_media_types = [];
    var send_media_titles = [];
    var send_media_message = [];

    let data1 = this.state.mediaArr;
    for (let i = 0; i < data1.length; i++) {
      send_media_types.push(data1[i].media_type);
      send_media_titles.push(data1[i].title);
      send_media_message.push(data1[i].message);
    }

    consolepro.consolelog('send_media_types', send_media_types.join(','));

    // if (post_image == 'NA') {
    //   msgProvider.toast(msgText.emptyimageandvideo[config.language], 'center');
    //   return false;
    // }
    // if (title == '') {
    //   msgProvider.toast(msgText.emptytitle[config.language], 'center');
    //   return false;
    // }
    // if (message == '') {
    //   msgProvider.toast(msgText.emptyMessage[config.language], 'center');
    //   return false;
    // }

    let user_id = await localStorage.getItemString('user_id');
    let url = config.baseURL + 'signup_step5.php';
    var data = new FormData();
    data.append('user_id', user_id);
    data.append('player_title', send_media_titles.join(','));
    data.append('player_description', send_media_message.join(','));
    data.append('type', send_media_types.join(','));
    for (let i = 0; i < mediaArr.length; i++) {
      if (mediaArr[i].media_type == 1) {
        data.append('image_thum[]', {
          uri: mediaArr[i].image,
          type: 'image/jpg', // or photo.type
          name: 'image.jpg',
        });
      } else {
        data.append('image_thum[]', {
          uri: mediaArr[i].image,
          type: 'image/jpg', // or photo.type
          name: 'image.jpg',
        });
        data.append('video_file[]', {
          uri: mediaArr[i].video,
          name: 'video.mp4',
          type: 'video/mp4',
        });
      }
    }

    consolepro.consolelog('data', data);
    consolepro.consolelog('url', url);
    // return false;
    apifuntion
      .postApi(url, data)
      .then(obj => {
        consolepro.consolelog('user_arr', obj);
        if (obj.success == 'true') {
          var user_arr = obj.user_details;
          var user_id = user_arr.user_id;

          setTimeout(() => {
            firebaseprovider.firebaseUserCreate();
            firebaseprovider.getMyInboxAllData();
          }, 1500);
          var profile_complete = user_arr.profile_complete;
          localStorage.setItemObject('user_arr', user_arr);
          this.props.navigation.navigate('SignupStep6BuySubscription', {
            pagenev: 0,
          });
        } else {
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg[config.language],
              false,
            );
            return false;
          }, 300);
        }
      })
      .catch(error => {
        consolepro.consolelog('-------- error ------- ' + error);
      });
  };

  addOne = () => {
    let {post_image, post_video, media_type, title, message} = this.state;
    let media_arr = this.state.mediaArr;

    consolepro.consolelog({
      post_image,
      post_video,
      media_type,
      title,
      message,
    });
    consolepro.consolelog('media_arr', media_arr);
    if (post_image == 'NA') {
      msgProvider.toast(msgText.emptyimageandvideo[config.language], 'center');
      return false;
    }
    if (title == '') {
      msgProvider.toast(msgText.emptytitle[config.language], 'center');
      return false;
    }
    if (message == '') {
      msgProvider.toast(msgText.emptyMessage[config.language], 'center');
      return false;
    }

    if (post_image != 'NA') {
      if (media_arr == '') {
        let data = '';
        let media_Arr = [];
        if (media_type == 1) {
          data = {
            media_type: media_type,
            video: 'NA',
            image: post_image,
            title: title,
            message: message,
          };
        } else {
          data = {
            media_type: media_type,
            video: post_video,
            image: post_image,
            title: title,
            message: message,
          };
        }
        media_Arr.push(data);

        this.setState({mediaArr: media_Arr});
        consolepro.consolelog('media_Arr-------------', media_Arr);
      } else {
        let data = '';
        if (media_type == 1) {
          data = {
            media_type: media_type,
            video: 'NA',
            image: post_image,
            title: title,
            message: message,
          };
        } else {
          data = {
            media_type: media_type,
            video: post_video,
            image: post_image,
            title: title,
            message: message,
          };
        }

        media_arr.push(data);
        let rev = media_arr.reverse();
        this.setState({mediaArr: rev});
      }
    }

    // this.setState({
    //   post_image: 'NA',
    //   post_video: 'NA',
    //   title: '',
    //   message: '',
    // });

    setTimeout(() => {
      this.continueOne();
    }, 400);

    setTimeout(() => {
      consolepro.consolelog('state media_Arr', this.state.mediaArr);
    }, 500);
  };

  addMore = () => {
    // this.setState({ AddMore: !this.state.AddMore  })
    let {post_image, post_video, media_type, title, message} = this.state;
    let media_arr = this.state.mediaArr;

    consolepro.consolelog({
      post_image,
      post_video,
      media_type,
      title,
      message,
    });
    consolepro.consolelog('media_arr', media_arr);
    if (post_image == 'NA') {
      msgProvider.toast(msgText.emptyimageandvideo[config.language], 'center');
      return false;
    }
    if (title == '') {
      msgProvider.toast(msgText.emptytitle[config.language], 'center');
      return false;
    }
    if (message == '') {
      msgProvider.toast(msgText.emptyMessage[config.language], 'center');
      return false;
    }
    // return false
    if (post_image != 'NA') {
      if (media_arr == '') {
        let data = '';
        let media_Arr = [];
        if (media_type == 1) {
          data = {
            media_type: media_type,
            video: 'NA',
            image: post_image,
            title: title,
            message: message,
          };
        } else {
          data = {
            media_type: media_type,
            video: post_video,
            image: post_image,
            title: title,
            message: message,
          };
        }
        media_Arr.push(data);

        this.setState({mediaArr: media_Arr});
        consolepro.consolelog('media_Arr-------------', media_Arr);
      } else {
        let data = '';
        if (media_type == 1) {
          data = {
            media_type: media_type,
            video: 'NA',
            image: post_image,
            title: title,
            message: message,
          };
        } else {
          data = {
            media_type: media_type,
            video: post_video,
            image: post_image,
            title: title,
            message: message,
          };
        }

        media_arr.push(data);
        let rev = media_arr.reverse();
        this.setState({mediaArr: rev});
      }
    }
    this.setState({
      post_image: 'NA',
      post_video: 'NA',
      title: '',
      message: '',
    });

    setTimeout(() => {
      consolepro.consolelog('state media_Arr', this.state.mediaArr);
    }, 500);
  };

  removephotp = (item, index) => {
    let data = this.state.mediaArr;
    consolepro.consolelog('data', data);
    data.splice(index, 1);
    this.setState({mediaArr: data});
  };

  editphotp = (item, index) => {
    let data = this.state.mediaArr;

    consolepro.consolelog('data', data);
    this.setState({
      post_image: data[index].image,
      post_video: data[index].video,
      title: data[index].title,
      message: data[index].message,
      media_type: data[index].media_type,
    });
    data.splice(index, 1);
    this.setState({mediaArr: data});
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar
          hidden={false}
          backgroundColor={Colors.statusbarcolor}
          translucent={false}
          barStyle="dark-content"
          networkActivityIndicatorVisible={true}
        />
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.newcameramodal}
          onRequestClose={() => {
            this.setState({newcameramodal: false});
          }}>
          <View style={styles.container}>
            <SafeAreaView
              style={{flex: 0, backgroundColor: Colors.theme_color}}
            />
            <StatusBar
              hidden={false}
              backgroundColor={Colors.whiteColor}
              translucent={false}
              barStyle="dark-content"
              networkActivityIndicatorVisible={true}
            />
            {this.renderCamera()}
          </View>
        </Modal>
        {/* ======= Modal For Camera Gallery by Provider ============ */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={this.state.cameragallerymodal}
          onRequestClose={() => {
            this.setState({cameragallerymodal: false});
          }}>
          <View
            style={{
              flex: 1,
              backgroundColor: '#00000030',
              alignItems: 'center',
            }}>
            <View
              style={{position: 'absolute', bottom: 25, width: screenWidth}}>
              <View
                style={{
                  backgroundColor: Colors.whiteColor,
                  borderRadius: 15,
                  width: '85%',
                  paddingVertical: (mobileH * 3.5) / 100,
                  alignSelf: 'center',
                }}>
                <TouchableOpacity>
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: 17,
                      alignSelf: 'center',
                      fontFamily: Font.FontRegular,
                    }}>
                    {Lang_chg.select_option_txt[config.language]}
                  </Text>
                </TouchableOpacity>
                <View
                  style={{
                    borderBottomColor: Colors.black_color,
                    borderBottomWidth: 0.5,
                    marginTop: 10,
                  }}></View>
                <TouchableOpacity
                  onPress={() => {
                    this.Camerapopen();
                  }}>
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: 18,
                      alignSelf: 'center',
                      fontFamily: Font.FontMedium,
                      marginTop: 10,
                    }}>
                    {Lang_chg.MediaCamera[config.language]}
                  </Text>
                </TouchableOpacity>
                <View
                  style={{
                    borderBottomColor: Colors.black_color,
                    borderBottomWidth: 0.3,
                    marginTop: 10,
                  }}></View>
                <TouchableOpacity
                  onPress={() => {
                    this.Galleryopen();
                  }}>
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: 18,
                      alignSelf: 'center',
                      fontFamily: Font.FontMedium,
                      marginTop: 10,
                    }}>
                    {Lang_chg.Mediagallery[config.language]}
                  </Text>
                </TouchableOpacity>
                <View
                  style={{
                    borderBottomColor: Colors.black_color,
                    borderBottomWidth: 0.5,
                    marginTop: 10,
                  }}></View>

                <TouchableOpacity
                  onPress={() => {
                    this.Galleryvideoopen();
                  }}>
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: 18,
                      alignSelf: 'center',
                      fontFamily: Font.FontMedium,
                      marginTop: 10,
                    }}>
                    {Lang_chg.videofromgallery[config.language]}
                  </Text>
                </TouchableOpacity>
                <View
                  style={{
                    borderBottomColor: Colors.black_color,
                    borderBottomWidth: 0.5,
                    marginTop: 10,
                  }}></View>

                <TouchableOpacity
                  onPress={() => {
                    this.Cameravideopopen();
                  }}>
                  <Text
                    style={{
                      color: Colors.black_color,
                      fontSize: 18,
                      alignSelf: 'center',
                      fontFamily: Font.FontMedium,
                      marginTop: 10,
                    }}>
                    {Lang_chg.videofromcamera[config.language]}
                  </Text>
                </TouchableOpacity>
              </View>
              <View
                style={{
                  marginTop: 15,
                  alignSelf: 'center',
                  borderRadius: 15,
                  backgroundColor: Colors.whiteColor,
                  width: '85%',
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingVertical: (mobileH * 2) / 100,
                }}>
                <TouchableOpacity
                  onPress={() => this.setState({cameragallerymodal: false})}
                  style={{
                    alignSelf: 'center',
                    width: '94%',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <Text
                    style={{
                      fontFamily: Font.FontRegular,
                      fontSize: (screenWidth * 4) / 100,
                      color: Colors.redColor,
                    }}>
                    {Lang_chg.cancelmedia[config.language]}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
        {/* <Cameragallery mediamodal={this.state.mediamodal}
          Camerapopen={() => {
            this.Camerapopen() 
          }}
          Galleryopen={() => {
            this.Galleryopen()
          }}
          Canclemedia={() => { this.setState({ mediamodal: false }) }}
        /> */}

        <ImageBackground
          source={localimag.StepHeaderImage}
          resizeMode="cover"
          style={styles.HeaderImage}>
          <View style={styles.RowView}>
            <TouchableOpacity onPress={() => this.handleBackPress()}>
              <Image source={localimag.BackArrow} style={styles.ArrowImage} />
            </TouchableOpacity>
            <Text style={styles.Steptxt}>
              {Lang_chg.Step5[config.language]}
            </Text>
            <TouchableOpacity
              onPress={() =>
                this.props.navigation.navigate('SignupStep6BuySubscription', {
                  pagenev: 0,
                })
              }
              style={{
                backgroundColor: Colors.whiteColor,
                width: (mobileW * 16) / 100,
                paddingVertical: (mobileH * 0.6) / 100,
                borderRadius: (mobileW * 5) / 100,
                alignItems: 'center',
                marginLeft: (mobileW * 50) / 100,
                flexDirection: 'row',
                justifyContent: 'center',
              }}>
              <Text
                style={{
                  fontSize: (mobileW * 3) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.black_color,
                }}>
                {Lang_chg.Skip[config.language]}
              </Text>
              <Image
                source={localimag.skipIcon}
                style={{
                  height: (mobileW * 3) / 100,
                  width: (mobileW * 4) / 100,
                }}
              />
            </TouchableOpacity>
          </View>
          <Text style={styles.Profiletxt}>
            {Lang_chg.CompleteYourProfile[config.language]}
          </Text>
        </ImageBackground>

        <KeyboardAwareScrollView
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            width: mobileW,
            paddingBottom: (mobileH * 2) / 100,
          }}
          keyboardShouldPersistTaps="handled">
          <View
            style={{
              width: (mobileW * 95) / 100,
              alignSelf: 'center',
              marginRight: (mobileW * 3) / 100,
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                width: (mobileW * 98) / 100,
                alignSelf: 'center',
                marginTop: (mobileW * 8) / 100,
              }}>
              <Text
                style={{
                  color: Colors.black_color,
                  fontSize: (mobileW * 2.5) / 100,
                  fontFamily: Font.FontSemiBold,
                  width: (mobileW * 20) / 100,
                  // textAlign:'center',
                  paddingLeft: (mobileW * 6) / 100,
                }}>
                {Lang_chg.Personal[config.language]}
              </Text>
              <Text style={styles.StepNumber}>
                {Lang_chg.Career[config.language]}
              </Text>
              <Text style={styles.StepNumber}>
                {Lang_chg.MedicalHistory[config.language]}
              </Text>
              <Text style={styles.StepNumber}>
                {Lang_chg.Skills[config.language]}
              </Text>
              <Text style={styles.StepNumber}>
                {Lang_chg.Images[config.language]}
              </Text>
            </View>

            <View
              style={{
                width: mobileW,
                alignSelf: 'center',
                marginTop: (mobileW * 2) / 100,
              }}>
              <Image
                source={localimag.step5}
                style={{
                  height: (mobileW * 5.7) / 100,
                  width: (mobileW * 90) / 100,
                  resizeMode: 'contain',
                  alignSelf: 'center',
                  marginLeft: (mobileW * 4) / 100,
                }}
              />
            </View>
          </View>

          {/* -------------------- */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: 'center',
              bottom: 10,
              marginTop: (mobileH * 5) / 100,
            }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                width: (mobileW * 90) / 100,
                justifyContent: 'space-between',
                alignSelf: 'center',
              }}>
              <Text style={styles.Labeltxt}>
                {Lang_chg.UploadPhotoVideo[config.language]}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  this.addMore();
                }}
                activeOpacity={0.7}>
                <Text
                  style={{
                    fontSize: (mobileW * 3.2) / 100,
                    fontFamily: Font.FontMedium,
                    color: Colors.Greentxt2,
                    textDecorationLine: 'underline',
                  }}>
                  {'+'} {Lang_chg.AddMore[config.language]}
                </Text>
              </TouchableOpacity>
            </View>
            {/* <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              width: mobileW * 50 / 100,
              justifyContent: 'space-between',
              marginTop:mobileH*1/100
              // alignSelf: 'center',
            }}>
                     <TouchableOpacity
                        onPress={() => {this.setState({media_type:0})}}
                        style={[styles.YesNoView,{flexDirection:'row',alignItems:'center',justifyContent:'center'}]}>
                        <Image style={styles.Round}
                          source={this.state.media_type==0?localimag.checkSelected:localimag.grayDot}>
                        </Image>
                        <Text
                          style={styles.YesNotxt}
                        >{Lang_chg.Image_txt[config.language]}
                        </Text>
                      </TouchableOpacity>
                      <TouchableOpacity
                        onPress={() => {this.setState({media_type:1})}}
                        style={[styles.YesNoView,{flexDirection:'row',alignItems:'center',justifyContent:'center'}]}>
                        
                        <Image style={styles.Round}
                          source={this.state.media_type==1?localimag.checkSelected:localimag.grayDot}>
                        </Image>
                        <Text
                          style={styles.YesNotxt}
                        >{Lang_chg.video_txt[config.language]}
                        </Text>
                      </TouchableOpacity>
            </View> */}
            {this.state.post_image == 'NA' ? (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.setState({cameragallerymodal: true});
                }}
                style={{marginTop: (mobileH * 2.5) / 100}}>
                <Image
                  source={localimag.uploadeImgVideo}
                  style={{
                    height: (mobileW * 42) / 100,
                    width: (mobileW * 90) / 100,
                    borderRadius: (mobileW * 2) / 100,
                  }}></Image>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => {
                  this.setState({cameragallerymodal: true});
                }}
                style={{marginTop: (mobileH * 2.5) / 100}}>
                <Image
                  source={{uri: this.state.post_image}}
                  style={{
                    height: (mobileW * 42) / 100,
                    width: (mobileW * 90) / 100,
                    borderRadius: (mobileW * 2) / 100,
                  }}></Image>
              </TouchableOpacity>
            )}

            {/* { this.state.mediaArr  !=''  &&
              <FlatList
              data={this.state.mediaArr}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingBottom: mobileH * 2.5 / 100 }}
              renderItem={({ item, index }) =>
              <View style={{marginTop:mobileH*2/100,}}>
             
             <ImageBackground
                resizeMode='cover'
                source={{uri:item.image}}
                style={{
                  marginHorizontal:mobileW*1/100,
                  height: mobileW * 25 / 100,
                  marginTop: mobileH * 2 / 100,
                  width: mobileW * 25 / 100,
                  borderRadius: mobileW * 2 / 100,
                  alignItems:'flex-end',
                 
                }}>
                  <TouchableOpacity
                  style={{ height: mobileW * 5/100,
                  width: mobileW *5/100,
                  bottom:mobileH*1/100,
                  right:-mobileW*1/100}}
                  onPress={()=>this.removephotp(item,index)}>
                  <Image 
                    resizeMode='contain' 
                    source={localimag.cancel}
                    style={{
                    height: mobileW * 5/100,
                    width: mobileW *5/100,
                 
                    
                  }}/>
                  </TouchableOpacity>
                </ImageBackground>
              </View>
           }/>} */}

            {/* ----------Title---------- */}
            <Text style={[styles.Labeltxt, {marginTop: (mobileH * 4) / 100}]}>
              {Lang_chg.Title[config.language]}
            </Text>
            <View style={styles.ViewText}>
              <View style={{width: '6%'}}>
                <Image
                  style={styles.image}
                  source={localimag.titleIcon}></Image>
              </View>
              <TextInput
                style={styles.TextInputStyle}
                ref={input => {
                  this.textinput = input;
                }}
                onChangeText={txt => {
                  this.setState({title: txt});
                }}
                maxLength={100}
                keyboardType={'default'}
                returnKeyLabel="done"
                returnKeyType="done"
                onSubmitEditing={() => {
                  Keyboard.dismiss();
                }}
                placeholderTextColor={Colors.GreyPlaceholder}
                placeholder={Lang_chg.EnterTitle[config.language]}
                value={this.state.title}
              />
            </View>
            <View style={styles.BottomLine}></View>

            {/* ----------Description---------- */}
            <Text style={[styles.Labeltxt, {marginTop: (mobileH * 4) / 100}]}>
              {Lang_chg.Description[config.language]}
            </Text>
            <View
              style={{
                width: (mobileW * 90) / 100,
                borderRadius: 7,
                flexDirection: 'row',
                marginTop: (mobileH * 0.5) / 100,
              }}>
              <View
                style={{
                  width: '6%',
                  marginTop:
                    Platform.OS == 'android'
                      ? (mobileH * 1.5) / 100
                      : Font.NoteIosMarginTop,
                }}>
                <Image style={styles.image} source={localimag.NotePen}></Image>
              </View>
              <TextInput
                style={{
                  width: (mobileW * 79) / 100,
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontMedium,
                  height: 100,
                  marginLeft: (mobileW * 2.5) / 100,
                  textAlignVertical: 'top',
                  color: Colors.black_color,
                }}
                multiline={true}
                maxLength={250}
                placeholderTextColor={Colors.GreyPlaceholder}
                placeholder={Lang_chg.EnterDescription[config.language]}
                keyboardType="default"
                returnKeyLabel="done"
                returnKeyType="done"
                ref={input => {
                  this.mobilefield = input;
                }}
                onSubmitEditing={() => {
                  Keyboard.dismiss();
                }}
                onFocus={() => {
                  this.setState({errorno: 0, activeinput: 1});
                }}
                onChangeText={txt => {
                  this.setState({message: txt});
                }}
                value={this.state.message}
              />
            </View>
            <View style={styles.BottomLine}></View>

            {/* {this.state.mediaArr  ==''  &&
              <View
                style={{ marginTop: mobileH * 4 / 100, borderBottomWidth: mobileW * 1 / 100, borderColor: Colors.redColor }}
              ></View>
            } */}

            {this.state.mediaArr != '' && (
              <FlatList
                data={this.state.mediaArr}
                //  horizontal={true}
                showsHorizontalScrollIndicator={false}
                //  contentContainerStyle={{ paddingBottom: mobileH * 2.5 / 100 }}
                renderItem={({item, index}) => (
                  <View>
                    <View
                      style={{
                        width: mobileW,
                        marginBottom: (mobileW * 3) / 100,
                        marginTop: (mobileH * 3) / 100,
                        flexDirection: 'row',
                        alignItems: 'center',
                        backgroundColor: Colors.whiteColor,
                        elevation: 5,
                        shadowColor: '#000',
                        shadowOffset: {width: 0, height: 1},
                        shadowOpacity: 0.1,
                        shadowRadius: 5,
                        borderBottomLeftRadius: (mobileW * 1) / 100,
                        borderBottomRightRadius: (mobileW * 1) / 100,
                        // borderColor: 'red',
                        //borderRadius: mobileW * 2 / 100,
                        //borderWidth: mobileW * 1 / 100,
                      }}>
                      <ImageBackground
                        // resizeMode='contain'
                        imageStyle={{
                          borderTopLeftRadius: (mobileW * 1) / 100,
                          borderTopRightRadius: (mobileW * 1) / 100,
                        }}
                        style={{
                          height: (mobileW * 25) / 100,
                          width: (mobileW * 25) / 100,
                        }}
                        source={{uri: item.image}}>
                        {item.media_type == 2 && (
                          <Image
                            style={{
                              height: (mobileW * 7) / 100,
                              width: (mobileW * 10) / 100,
                              position: 'absolute',
                              bottom: 0,
                            }}
                            source={localimag.playIcon}></Image>
                        )}
                      </ImageBackground>
                      <View style={{}}>
                        <Text
                          style={{
                            fontSize: (mobileW * 3.2) / 100,
                            fontFamily: Font.FontSemiBold,
                            color: Colors.black_color,
                            width: (mobileW * 55) / 100,
                            marginLeft: (mobileW * 2) / 100,
                          }}>
                          {'' + item.title + ''}
                        </Text>

                        <Text
                          style={{
                            fontSize: (mobileW * 2.7) / 100,
                            fontFamily: Font.FontRegular,
                            marginTop: (mobileW * 0.5) / 100,
                            color: Colors.GreyPlaceholder,
                            width: (mobileW * 62) / 100,
                            marginLeft: (mobileW * 2) / 100,
                          }}>
                          {'' + item.message + ''}
                        </Text>
                        <View
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            // marginLeft: mobileW * 2 / 100,
                            marginTop: (mobileW * 1) / 100,
                          }}>
                          {/* <TouchableOpacity onPress={()=>{}}>
                    <Image style={{ width: mobileW * 4 / 100, height: mobileW * 4 / 100 }}
                      source={localimag.edit858}
                    ></Image>
                   </TouchableOpacity> */}

                          <TouchableOpacity
                            onPress={() => {
                              this.removephotp(item, index);
                            }}>
                            <Image
                              style={{
                                width: (mobileW * 4) / 100,
                                height: (mobileW * 4) / 100,
                                marginLeft: (mobileW * 2) / 100,
                              }}
                              source={localimag.trash68}></Image>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  </View>
                )}
              />
            )}

            {/* ----------button---------- */}
            <View
              style={{
                alignItems: 'center',
                alignSelf: 'center',
                marginTop: (mobileH * 5) / 100,
              }}>
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => {
                  this.state.mediaArr != ''
                    ? this.continuefinal()
                    : this.addOne();
                }}
                // onPress={() => { this.props.navigation.navigate('SignupStep6BuySubscription', { pagenev: 0 }) }}
              >
                <LinearGradient
                  style={styles.LinearButton}
                  start={{x: 1, y: 0}}
                  end={{x: 1, y: 1}}
                  colors={[Colors.ButtonGreen, Colors.ButtonYellow]}>
                  <Text style={styles.Buttontxt}>
                    {Lang_chg.Continue[config.language]}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAwareScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // alignItems: 'center',
    backgroundColor: Colors.whiteColor,
  },
  image: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: 'contain',
  },

  Touchable: {
    alignItems: 'center',
    marginTop: (mobileH * 5) / 100,
    width: (mobileW * 56) / 100,
  },
  // --------Header--------
  HeaderImage: {
    height: (mobileW * 30) / 100,
    width: mobileW,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  RowView: {
    flexDirection: 'row',
    alignItems: 'center',
    width: (mobileW * 92) / 100,
    marginLeft: (mobileW * 4) / 100,
  },
  Steptxt: {
    color: Colors.whiteColor,
    fontSize: (mobileW * 6) / 100,
    fontFamily: Font.FontSemiBold,
    marginLeft: (mobileW * 1.2) / 100,
  },
  ArrowImage: {
    height: (mobileW * 5) / 100,
    width: (mobileW * 5) / 100,
    tintColor: Colors.whiteColor,
  },
  Profiletxt: {
    color: Colors.whiteColor,
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    marginLeft: (mobileW * 4) / 100,
    paddingTop: (mobileH * 1) / 100,
  },
  // --------Header--------

  StepNumber: {
    color: Colors.black_color,
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
    width: (mobileW * 20) / 100,
    textAlign: 'center',
  },
  TextInputStyle: {
    width: (mobileW * 82) / 100,
    marginTop: Platform.OS == 'ios' ? (mobileW * 1) / 100 : (mobileW * 0) / 100,
    color: Colors.black_color,
    // justifyContent: 'center',
    paddingLeft: (mobileW * 1.5) / 100,
    alignSelf: 'center',
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    paddingVertical: (mobileW * 2.5) / 100,
  },
  ViewText: {
    flexDirection: 'row',
    width: (mobileW * 88) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
  },
  ViewText1: {
    flexDirection: 'row',
    width: (mobileW * 42) / 100,
    alignSelf: 'center',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: (mobileW * 0.2) / 100,
  },
  LinearButton: {
    width: (mobileW * 86) / 100,
    paddingVertical: (mobileH * 2) / 100,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
    width: (mobileW * 55) / 100,
  },
  BottomLine: {
    width: '100%',
    alignSelf: 'center',
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.black_color,
  },
  YesNotxt: {
    color: Colors.black_color,
    fontSize: (mobileW * 3.3) / 100,
    fontFamily: Font.FontSemiBold,
    marginLeft: (mobileW * 2.5) / 100,
  },
  Round: {
    width: (mobileW * 3.5) / 100,
    height: (mobileW * 3.5) / 100,
    resizeMode: 'contain',
  },
  flipButton: {
    flex: 0.3,
    height: 40,
    marginHorizontal: 2,
    marginBottom: 50,
    marginTop: 10,
    borderRadius: 8,
    borderColor: 'white',
    borderWidth: 1,
    padding: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flipButton45: {
    height: 40,
    margin: 1,
    borderColor: 'white',
    borderWidth: 1,
    padding: 5,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  autoFocusBox: {
    position: 'absolute',
    height: 64,
    width: 64,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: 'white',
    opacity: 0.4,
  },
  flipText: {
    color: Colors.redColor,
    fontSize: 15,
  },
  zoomText: {
    position: 'absolute',
    bottom: 70,
    zIndex: 2,
    left: 2,
  },
  picButton: {
    backgroundColor: 'darkseagreen',
  },
  facesContainer: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    left: 0,
    top: 0,
  },
  face: {
    padding: 10,
    borderWidth: 2,
    borderRadius: 2,
    position: 'absolute',
    borderColor: '#FFD700',
    justifyContent: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  landmark: {
    width: landmarkSize,
    height: landmarkSize,
    position: 'absolute',
    backgroundColor: 'red',
  },
  faceText: {
    color: '#FFD700',
    fontWeight: 'bold',
    textAlign: 'center',
    margin: 10,
    backgroundColor: 'transparent',
  },
  text: {
    padding: 10,
    borderWidth: 2,
    borderRadius: 2,
    position: 'absolute',
    borderColor: '#F00',
    justifyContent: 'center',
  },

  textBlock: {
    color: '#F00',
    position: 'absolute',
    textAlign: 'center',
    backgroundColor: 'transparent',
  },

  mediaPlayer: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    // backgroundColor: 'black',
    justifyContent: 'center',
  },
});
