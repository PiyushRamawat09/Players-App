import React, { Component } from "react";
import {
  Text,
  RefreshControl,
  BackHandler,
  SafeAreaView,
  StatusBar,
  KeyboardAvoidingView,
  Alert,
  View,
  StyleSheet,
  Keyboard,
  Dimensions,
  ImageBackground,
  TouchableOpacity,
  Image,
  Modal,
  FlatList,
  ScrollView,
  RadioButton,
  Button,
  TextInput,
} from "react-native";
import {
  config,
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
} from "../Provider/utilslib/Utils";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";
import MultiSlider from "@ptomasroos/react-native-multi-slider";
import FooterRrcruiter from "../Provider/FooterRrcruiter";
import LinearGradient from "react-native-linear-gradient";
import HideWithKeyboard from "react-native-hide-with-keyboard";

export default class R_FilterHome extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      tabId: this.props.route.params.tabId, //0-player 1=club
      filterType: 0,
      headerList: [
        { id: 0, name: Lang_chg.players[config.language], status: true },
        { id: 1, name: Lang_chg.Clubs[config.language], status: false },
      ],

      user_id: "",
      search_player: "",
      search_club: "",
      player_arr: "",
      club_arr: "",
      user_name: "",
      user_img: "",
      email: "",
      refresh: false,
      modalFilter: false,
      // -------------------filter----------------
      nationality: "",
      position: "",
      location: "",

      values: [25, 50],
      height: [10, 140],

      // ------nationality------------
      modalNationality: false,
      modalLanguage: false,
      search_nationality: "",
      nationality_id: "",
      nationality: "",
      nationality_arr: "",
      nationality_arr1: "",

      // ------bestProfile------------
      modalPosition: false,
      position_id: "",
      position: "",
      positionArr: "",
      positionArr1: "",
      btn_status: true,
      filtered_arr: "NA",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  async componentDidMount() {
    consolepro.consolelog("iam create password");
    if (this.state.tabId == 0) {
      this.setState({ filterType: 1 });
    } else {
      this.setState({ filterType: 2 });
    }
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );

    let filter_data = await localStorage.getItemObject("filter_data");
    if (filter_data != null) {
      this.setState({
        position_id: filter_data.position_id,
        nationality_id: filter_data.nationality_id,
        values: filter_data.values,

        location: filter_data.location,
        latitude: filter_data.latitude,
        longitude: filter_data.longitude,
      });
    }

    this.focusListener = this.props.navigation.addListener("focus", () => {
      this.setAddress();
    });
    this.getnationalityArr();
    this.getpositionArr();
  }
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
  };
  setAddress = () => {
    consolepro.consolelog("user_address2", user_address2);
    if (global.user_address2 != "NA") {
      this.setState({
        location: user_address2,
        latitude: user_address_lat,
        longitude: user_address_long,
      });
    }
  };
  multiSliderValuesChange = (values) => {
    this.setState({
      values,
    });
  };

  // ------------------------best profile------------------
  getpositionArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "best_profile_position.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.position_arr;
          let position_name = "";
          if (data != "NA") {
            for (let i = 0; i < data.length; i++) {
              if (data[i].position_id == this.state.position_id) {
                data[i].status = true;
                position_name = data[i].position;
              }
            }
            this.setState({
              position: position_name,
              positionArr: data,
              positionArr1: data,
            });
          } else {
            this.setState({ positionArr: "NA", positionArr1: "NA" });
          }
        } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          return false;
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };
  selectBestProfile = (id) => {
    consolepro.consolelog("id", id);
    let data = this.state.positionArr;
    let data1 = this.state.positionArr1;

    let best_position_id = "";
    let position_name = "";

    for (let i = 0; i < data.length; i++) {
      data[i].status = false;
    }
    for (let i = 0; i < data.length; i++) {
      if (id == data[i].position_id) {
        data[i].status = true;
        best_position_id = data[i].position_id;
        position_name = data[i].position;
      }
    }
    this.setState({ positionArr: data, positionArr1: data });
    this.setState({
      position_id: best_position_id,
      position: position_name,
    });

    this.setState({ modalPosition: false });
  };

  getnationalityArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    if (user_id != null) {
      this.setState({ user_id: user_id });
    }
    let url = config.baseURL + "get_nationality.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.nationality_arr;
          let nationality_name = "";

          if (data != "NA") {
            for (let i = 0; i < data.length; i++) {
              if (data[i].nationality_id == this.state.nationality_id) {
                data[i].status = true;
                nationality_name = data[i].nationality_name;
              }
            }
            this.setState({
              nationality: nationality_name,
              nationality_arr: data,
              nationality_arr1: data,
            });
          } else {
            this.setState({ nationality_arr: "NA", nationality_arr1: "NA" });
          }
        } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          return false;
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };
  _searchnationality = (textToSearch) => {
    let { nationality_arr } = this.state;
    this.setState({ search_nationality: textToSearch });
    let data1 = this.state.nationality_arr1;
    if (data1 != "NA") {
      consolepro.consolelog("data1", data1);
      if (data1 != "NA") {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return (
            item.nationality_name.toString().toLowerCase().indexOf(text_data) >=
            0
          );
        });

        if (newData.length > 0) {
          this.setState({ nationality_arr: newData });
        } else if (newData.length <= 0) {
          this.setState({ nationality_arr: "NA" });
        }
      }
    }
  };
  selectNationality = (item, index) => {
    let data1 = this.state.nationality_arr;
    let data2 = this.state.nationality_arr1;
    let nationality = "";
    let nationality_id = "";

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data2.length; i++) {
      data2[i].status = false;
    }
    data1[index].status = true;
    nationality = data1[index].nationality_name;
    nationality_id = data1[index].nationality_id;
    this.setState({
      nationality_arr: data1,
      nationality_arr1: data2,
      nationality_id: data1[index].nationality_id,
      nationality: data1[index].nationality_name,
    });
    this.setState({ modalNationality: false });
  };
  checkNationality = () => {
    let data1 = this.state.nationality_arr;
    let data2 = this.state.nationality_arr1;
    let id = this.state.nationality_id;
    consolepro.consolelog({ data1, id });
    for (let i = 0; i < data2.length; i++) {
      if (data2[i].nationality_id == id) {
        data2[i].status = true;
      }
    }
    // setTimeout(() => {
    consolepro.consolelog("nationality_arr", this.state.nationality_arr);
    this.setState({ nationality_arr: data2, modalNationality: true });
    // }, 500);
  };
  searchFunction = async () => {
    let {
      position_id,
      nationality_id,
      location,
      latitude,
      longitude,
      values,
    } = this.state;
    consolepro.consolelog({
      position_id,
      nationality_id,
      location,
      latitude,
      longitude,
      values,
    });
    // if(latitude==undefined && longitude==undefined){
    //   var latitude_new=0
    //   var longitude_new=0
    // }
    // if (location == '') {
    //   msgProvider.toast(msgText.emptylocation[config.language], 'center')
    //   return false
    //  }
    // if(this.state.filterType==1){
    //   if (position_id == '') {
    //   msgProvider.toast(msgText.emptyposition[config.language], 'center')
    //   return false
    //  }
    // }

    // if (nationality_id == '') {
    //   msgProvider.toast(msgText.emptynationality[config.language], 'center')
    //   return false
    // }
    let user_id = await localStorage.getItemString("user_id");
    let url = config.baseURL + "recruiter_side_home_filter.php";
    var data = new FormData();
    data.append("user_id", parseInt(user_id));
    if (this.state.filterType == 1) {
      data.append("position_id", position_id);
      data.append("max_age", values[1]);
      data.append("min_age", values[0]);
    }
    data.append("nationality_id", nationality_id);
    data.append("type", this.state.filterType);
    //data.append('address', location)
    data.append("latitude", 0);
    data.append("longitude", 0);

    consolepro.consolelog("data", data);
    consolepro.consolelog("url", url);
    //  return false
    apifuntion
      .postApi(url, data)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });

          var data = obj.filtered_arr;
          if (data != "NA") {
            this.setState({ filtered_arr: data, filtered_arr: data });
          } else {
            this.setState({ filtered_arr: "NA", filtered_arr: "NA" });
          }
          let filter_data = "";
          let data1 = {
            position_id: position_id,
            nationality_id: nationality_id,
            location: location,
            latitude: latitude,
            longitude: longitude,
            values: values,
          };
          filter_data = data1;
          consolepro.consolelog("filter_dataaaaaa", filter_data);
          consolepro.consolelog(
            "tabId-------------",
            this.props.route.params.tabId
          );

          localStorage.setItemObject("filter_data", filter_data);
          localStorage.setItemObject("filter_arr", obj.filtered_arr);
          if (this.props.route.params.tabId == 0) {
            localStorage.setItemString("filter_for", "1"); //1-player 2-club
          } else {
            localStorage.setItemString("filter_for", "2"); //1-player 2-club
          }
          // let filter_for= await localStorage.getItemString('filter_for');
          //  consolepro.consolelog('filter_for',filter_for)

          this.props.navigation.navigate("R_Home");
        } else {
          msgProvider.alert(
            msgTitle.information[config.language],
            obj.msg[config.language],
            false
          );
          return false;
        }
      })
      .catch((error) => {
        consolepro.consolelog("-------- error ------- " + error);
        msgProvider.alert(
          msgTitle.internet[config.language],
          msgText.networkconnection[config.language],
          false
        );
      });
  };
  // searchFunction=async()=>{
  //   let{position_id,nationality_id,location,latitude,longitude,values}=this.state;
  //   consolepro.consolelog({position_id,nationality_id,location,values})

  //   if (location == '') {
  //     msgProvider.toast(msgText.emptylocation[config.language], 'center')
  //     return false
  //    }
  //   if(this.state.filterType==1){
  //     if (position_id == '') {
  //     msgProvider.toast(msgText.emptyposition[config.language], 'center')
  //     return false
  //    }
  //   }

  //   if (nationality_id == '') {
  //     msgProvider.toast(msgText.emptynationality[config.language], 'center')
  //     return false
  //   }
  //   let user_id= await localStorage.getItemString('user_id')
  //   if(this.state.filterType==1){
  //   var url = config.baseURL + "recruiter_side_home_filter.php?user_id=" + user_id+'&address='+location+'&position_id='+position_id+'&nationality_id='+nationality_id+'&min_age='+values[0]+'&max_age='+values[1]+'&type='+ this.state.filterType;
  //   }else{
  //   var url = config.baseURL + "recruiter_side_home_filter.php?user_id=" + user_id+'&address='+location+'&nationality_id='+nationality_id+'&type='+ this.state.filterType;
  // }
  //   consolepro.consolelog('url', url)
  //   apifuntion.getApi(url).then((obj) => {
  //     consolepro.consolelog(obj)
  //     if (obj.success == 'true') {
  //       consolepro.consolelog('obj', obj);
  //       this.setState({refresh:false})

  //       var data = obj.filtered_arr;
  //       if (data != 'NA') {

  //         this.setState({ filtered_arr: data ,filtered_arr:data})

  //       } else {
  //         this.setState({ filtered_arr: 'NA',filtered_arr:'NA' })

  //       }
  //       let filter_data='';
  //       let data1={
  //         "position_id":position_id,
  //         "nationality_id":nationality_id,
  //         "location":location,
  //         "latitude":latitude,
  //         "longitude":longitude,
  //         "values":values,
  //       }
  //       filter_data=data1;
  //       consolepro.consolelog('filter_dataaaaaa',filter_data)
  //       consolepro.consolelog('tabId-------------',this.props.route.params.tabId)

  //       localStorage.setItemObject('filter_data',filter_data)
  //       localStorage.setItemObject('filter_arr',obj.filtered_arr)
  //       if(this.props.route.params.tabId==0){
  //         localStorage.setItemString('filter_for','1')//1-player 2-club
  //       }
  //      else{
  //       localStorage.setItemString('filter_for','2')//1-player 2-club
  //      }
  //     // let filter_for= await localStorage.getItemString('filter_for');
  //     //  consolepro.consolelog('filter_for',filter_for)

  //      this.props.navigation.navigate('R_Home')
  //     } else {
  //       msgProvider.alert(msgTitle.information[config.language], obj.msg[config.language], false);
  //       return false;
  //     }
  //   }).catch((error) => {
  //     consolepro.consolelog("-------- error ------- " + error);
  //     msgProvider.alert(msgTitle.internet[config.language], msgText.networkconnection[config.language], false);
  //   })

  // }
  resetfilter = async () => {
    let filter_arr = await localStorage.getItemObject("filter_arr");
    consolepro.consolelog("filter_arr", filter_arr);
    localStorage.setItemObject("filter_data", null);
    localStorage.setItemObject("filter_arr", null);
    localStorage.setItemString("filter_for", null);
    consolepro.consolelog("filter_arr", filter_arr);
    global.user_address2 = "NA";
    global.user_address_lat = "Na";
    global.user_address_long = "NA";
    this.props.navigation.goBack();
  };
  render() {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
        <SafeAreaView style={styles.container}>
          <StatusBar
            hidden={false}
            backgroundColor={Colors.whiteColor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />

          {/* Header start */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              alignSelf: "center",
              flexDirection: "row",
              marginTop: (mobileW * 1) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                this.props.navigation.goBack();
              }}
              style={{ width: (mobileW * 10) / 100 }}
            >
              <Image
                source={localimag.BackArrow}
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                }}
              />
            </TouchableOpacity>
            <View style={{ width: (mobileW * 70) / 100 }}>
              <Text
                style={{
                  fontSize: (mobileW * 4.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  //marginTop: mobileH * 0.5 / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.Filter_txt[config.language]}
              </Text>
            </View>
            <View style={{ width: (mobileW * 10) / 100 }}></View>
          </View>
          {/* Header end*/}
          <KeyboardAwareScrollView
            contentContainerStyle={{
              flexGrow: 1,
              backgroundColor: Colors.whiteColor,
              paddingBottom: (mobileH * 5) / 100,
            }}
            showsVerticalScrollIndicator={false}
          >
            <View
              style={{
                width: (mobileW * 90) / 100,
                alignSelf: "center",
                marginTop: (mobileH * 10) / 100,
              }}
            >
              {/* --------------location--------------- */}

              <Text style={styles.Labeltxt}>
                {Lang_chg.location[config.language]}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  this.setState({ modalFilter: false }),
                    this.props.navigation.navigate("Location");
                }}
                style={styles.ViewText}
              >
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.location}
                  ></Image>
                </View>
                {this.state.location != "" ? (
                  <Text
                    style={{
                      width: (mobileW * 77) / 100,
                      color: Colors.black_color,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 3) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    }}
                  >
                    {this.state.location}
                  </Text>
                ) : (
                  <Text
                    style={{
                      width: (mobileW * 77) / 100,
                      color: Colors.GreyPlaceholder,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 3) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    }}
                  >
                    {Lang_chg.SelectLocation[config.language]}
                  </Text>
                )}
                <Image
                  style={styles.ArrowStyle}
                  source={localimag.RightArrow}
                ></Image>
              </TouchableOpacity>
              <View style={styles.BottomLine}></View>
              {/* --------------position on the playing field------------ */}
              {this.state.filterType == 1 && (
                <>
                  <Text
                    style={[
                      styles.Labeltxt,
                      { marginTop: (mobileH * 3) / 100 },
                    ]}
                  >
                    {Lang_chg.PositionPlayingField[config.language]}
                  </Text>
                  <TouchableOpacity
                    onPress={() => this.setState({ modalPosition: true })}
                    style={styles.ViewText}
                  >
                    <View style={{ width: "6%" }}>
                      <Image
                        style={styles.image}
                        source={localimag.soccer_playerGray}
                      ></Image>
                    </View>
                    {this.state.position != "" ? (
                      <Text
                        style={{
                          width: (mobileW * 77) / 100,
                          color: Colors.black_color,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          paddingTop:
                            config.device_type == "ios"
                              ? (mobileW * 3) / 100
                              : (mobileW * 2) / 100,
                          paddingBottom:
                            config.device_type == "ios"
                              ? (mobileW * 3.5) / 100
                              : (mobileW * 3) / 100,
                        }}
                      >
                        {this.state.position}
                      </Text>
                    ) : (
                      <Text
                        style={{
                          width: (mobileW * 77) / 100,
                          color: Colors.GreyPlaceholder,
                          // justifyContent: 'center',
                          paddingLeft: (mobileW * 1.5) / 100,
                          alignSelf: "center",
                          fontSize: (mobileW * 3.3) / 100,
                          fontFamily: Font.FontMedium,
                          paddingTop:
                            config.device_type == "ios"
                              ? (mobileW * 3) / 100
                              : (mobileW * 2) / 100,
                          paddingBottom:
                            config.device_type == "ios"
                              ? (mobileW * 3.5) / 100
                              : (mobileW * 3) / 100,
                        }}
                      >
                        {Lang_chg.select_position_txt[config.language]}
                      </Text>
                    )}
                    <Image
                      style={styles.ArrowStyle}
                      source={localimag.RightArrow}
                    ></Image>
                  </TouchableOpacity>
                  <View style={styles.BottomLine}></View>
                </>
              )}
              {/* --------------nationality--------------- */}

              <Text
                style={[styles.Labeltxt, { marginTop: (mobileH * 3) / 100 }]}
              >
                {Lang_chg.Nationality[config.language]}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  this.checkNationality();
                }}
                style={styles.ViewText}
              >
                <View style={{ width: "6%" }}>
                  <Image
                    style={styles.image}
                    source={localimag.Nationality}
                  ></Image>
                </View>
                {this.state.nationality != "" ? (
                  <Text
                    style={{
                      width: (mobileW * 77) / 100,
                      color: Colors.black_color,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 3) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    }}
                  >
                    {this.state.nationality}
                  </Text>
                ) : (
                  <Text
                    style={{
                      width: (mobileW * 77) / 100,
                      color: Colors.GreyPlaceholder,
                      // justifyContent: 'center',
                      paddingLeft: (mobileW * 1.5) / 100,
                      alignSelf: "center",
                      fontSize: (mobileW * 3.3) / 100,
                      fontFamily: Font.FontMedium,
                      paddingTop:
                        config.device_type == "ios"
                          ? (mobileW * 3) / 100
                          : (mobileW * 2) / 100,
                      paddingBottom:
                        config.device_type == "ios"
                          ? (mobileW * 3.5) / 100
                          : (mobileW * 3) / 100,
                    }}
                  >
                    {Lang_chg.SelectNationality[config.language]}
                  </Text>
                )}
                <Image
                  style={styles.ArrowStyle}
                  source={localimag.RightArrow}
                ></Image>
              </TouchableOpacity>
              <View style={styles.BottomLine}></View>

              {/* --------------slider------------- */}
              {this.state.filterType == 1 && (
                <>
                  <Text
                    style={[
                      styles.Labeltxt,
                      { marginTop: (mobileH * 3) / 100 },
                    ]}
                  >
                    {Lang_chg.Age[config.language]}
                  </Text>
                  <View style={styles.ViewText}>
                    <MultiSlider
                      values={[this.state.values[0], this.state.values[1]]}
                      sliderLength={(mobileW * 90) / 100}
                      onValuesChange={this.multiSliderValuesChange}
                      min={18}
                      max={110}
                      step={1}
                      selectedStyle={{
                        backgroundColor: Colors.theme_color,
                        paddingVertical: (mobileW * 0.5) / 100,
                      }}
                      unselectedStyle={{
                        backgroundColor: Colors.theme_color,
                        borderRadius: (mobileW * 10) / 100,
                        paddingVertical: (mobileW * 0.5) / 100,
                      }}
                      markerStyle={{
                        backgroundColor: Colors.whiteColor,
                        borderColor: Colors.theme_color,
                        borderWidth: 5,
                        elevation: 5,
                        shadowColor: "#000",
                        shadowOffset: { width: 1, height: 1 },
                        shadowOpacity: 0.5,
                        height: (mobileW * 5) / 100,
                        width: (mobileW * 5) / 100,
                      }}
                      pressedMarkerStyle={{
                        backgroundColor: Colors.theme_color,
                        borderColor: Colors.whiteColor,
                        borderRadius: (mobileW * 10) / 100,
                      }}
                    />
                  </View>
                  <View
                    style={[
                      styles.ViewText,
                      { justifyContent: "space-between" },
                    ]}
                  >
                    <Text style={styles.Labeltxt}>{this.state.values[0]}</Text>
                    <Text style={styles.Labeltxt}>{this.state.values[1]}</Text>
                  </View>
                </>
              )}
            </View>
          </KeyboardAwareScrollView>
          {/* ----------button---------- */}
          <View
            style={{
              width: (mobileW * 90) / 100,
              marginTop: (mobileH * 15) / 100,
              flexDirection: "row",
              alignSelf: "center",
              marginBottom: (mobileH * 5) / 100,
              justifyContent: "space-between",
            }}
          >
            <TouchableOpacity
              activeOpacity={0.7}
              style={{
                width: (mobileW * 43) / 100,
                paddingVertical: (mobileW * 3) / 100,
                alignSelf: "center",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: (mobileW * 8) / 100,
                borderWidth: 1,
                borderColor: Colors.lightGreen1,
              }}
              onPress={() => {
                this.resetfilter();
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 3.7) / 100,
                  fontFamily: Font.FontSemiBold,
                  color: Colors.ButtonYellow,
                }}
              >
                {Lang_chg.reset_txt[config.language]}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => {
                this.searchFunction();
              }}
            >
              <LinearGradient
                style={{
                  width: (mobileW * 43) / 100,
                  paddingVertical: (mobileW * 3.2) / 100,
                  alignSelf: "center",
                  justifyContent: "center",
                  alignItems: "center",
                  borderRadius: (mobileW * 8) / 100,
                }}
                start={{ x: 1, y: 0 }}
                end={{ x: 1, y: 1 }}
                colors={[Colors.ButtonGreen, Colors.ButtonYellow]}
              >
                <Text
                  style={{
                    fontSize: (mobileW * 3.7) / 100,
                    fontFamily: Font.FontSemiBold,
                    color: Colors.whiteColor,
                  }}
                >
                  {Lang_chg.search[config.language]}
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          {/* ------------modalNationality------------- */}
          <Modal
            animationType="slide"
            transparent={true}
            visible={this.state.modalNationality}
            onRequestClose={() => {
              this.setState({ modalNationality: false });
            }}
          >
            <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
              <SafeAreaView style={styles.container}>
                <StatusBar
                  hidden={false}
                  backgroundColor={Colors.whiteColor}
                  translucent={false}
                  barStyle="dark-content"
                  networkActivityIndicatorVisible={true}
                />

                <View
                  style={{
                    backgroundColor: Colors.theme_color,
                    height: (mobileH * 9) / 100,
                    flexDirection: "row",
                    alignItems: "center",
                    width: mobileW,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      width: (mobileW * 14) / 100,
                      height: (mobileW * 9) / 100,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: (mobileW * 4.5) / 100,
                    }}
                    onPress={() => this.setState({ modalNationality: false })}
                  >
                    <Image
                      resizeMode="contain"
                      style={{
                        width: (mobileW * 5) / 100,
                        height: (mobileW * 5) / 100,
                      }}
                      source={localimag.back}
                    ></Image>
                  </TouchableOpacity>
                  <View
                    style={{
                      width: (mobileW * 74) / 100,
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                      }}
                    >
                      {Lang_chg.Nationality[config.language]}
                    </Text>
                  </View>
                </View>

                <KeyboardAwareScrollView
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{
                    width: mobileW,
                    height: mobileH,
                    alignItems: "center",
                    borderTopRightRadius: (mobileW * 2) / 100,
                    borderTopLeftRadius: (mobileW * 2) / 100,
                    backgroundColor: Colors.whiteColor,
                  }}
                  keyboardShouldPersistTaps="handled"
                >
                  <View
                    style={{
                      marginTop: (mobileH * 3.5) / 100,
                      // marginBottom: mobileH * 1.2 / 100,
                      width: (mobileW * 90) / 100,
                      alignSelf: "center",
                      flexDirection: "row",
                      justifyContent: "center",
                      alignItems: "center",
                      height: (mobileH * 6) / 100,
                      borderRadius: (mobileW * 7) / 100,
                      borderColor: Colors.Grey2,
                      borderWidth: (mobileW * 0.1) / 100,
                      backgroundColor: Colors.whiteColor,
                    }}
                  >
                    <View
                      style={{
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Image
                        resizeMode="contain"
                        style={{
                          paddingLeft: (mobileW * 6) / 100,
                          width: (mobileW * 5) / 100,
                          height: (mobileW * 5) / 100,
                        }}
                        source={localimag.SearchIcon}
                      ></Image>
                    </View>
                    <TextInput
                      keyboardType="default"
                      returnKeyType="done"
                      // onChangeText={(txt) => { this.search(txt, 1) }}
                      maxLength={50}
                      style={{
                        color: Colors.black_color,
                        width: (mobileW * 65) / 100,
                        fontSize: (mobileW * 3.75) / 100,
                        fontFamily: Font.FontMedium,
                      }}
                      onChangeText={(txt) => this._searchnationality(txt)}
                      ref={(input) => {
                        this.search_nationality = input;
                      }}
                      placeholder={Lang_chg.SearchText[config.language]}
                      placeholderTextColor={Colors.placeholder_color}
                    ></TextInput>
                    <TouchableOpacity
                      onPress={() => {
                        this.search_nationality.clear(),
                          this.setState({
                            nationality_arr: this.state.nationality_arr1,
                          });
                      }}
                      style={{
                        width: "10%",
                        alignItems: "flex-end",
                        justifyContent: "center",
                        paddingRight: (mobileW * 2) / 100,
                      }}
                    >
                      <Image
                        style={{ width: 15, height: 15, resizeMode: "contain" }}
                        source={localimag.gray_cancel}
                      ></Image>
                    </TouchableOpacity>
                  </View>

                  <View
                    style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                  >
                    {this.state.nationality_arr != "NA" ? (
                      <FlatList
                        data={this.state.nationality_arr}
                        contentContainerStyle={{
                          marginBottom: (mobileH * 5) / 100,
                        }}
                        renderItem={({ item, index }) => (
                          <View>
                            <TouchableOpacity
                              onPress={() =>
                                this.selectNationality(item, index)
                              }
                              style={styles.ComomFlexDirection}
                            >
                              <Image
                                source={{ uri: config.img_url + item.image }}
                                resizeMode="contain"
                                style={{
                                  height: (mobileW * 6) / 100,
                                  width: (mobileW * 6) / 100,
                                }}
                              />
                              <View
                                style={[
                                  styles.justifyContentStyle,
                                  {
                                    paddingHorizontal: (mobileW * 2) / 100,
                                    width: (mobileW * 85) / 100,
                                  },
                                ]}
                              >
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3.5) / 100,
                                    fontFamily: Font.FontRegular,
                                    color: Colors.black_color,
                                    // marginLeft: mobileW * 2.5 / 100
                                  }}
                                >
                                  {item.nationality_name}
                                </Text>
                                {item.status == true && (
                                  <Image
                                    source={localimag.Greencheck}
                                    resizeMode="contain"
                                    style={{
                                      height: (mobileW * 4) / 100,
                                      width: (mobileW * 4) / 100,
                                      marginTop: (mobileW * 0.8) / 100,
                                    }}
                                  />
                                )}
                              </View>
                            </TouchableOpacity>
                            <View style={styles.BottomLine}></View>
                          </View>
                        )}
                      />
                    ) : (
                      <View
                        style={{
                          width: (mobileW * 90) / 100,
                          alignSelf: "center",
                          alignItems: "center",
                          marginTop: (mobileH * 10) / 100,
                        }}
                      >
                        <Text
                          style={{
                            fontSize: (mobileW * 3.5) / 100,
                            fontFamily: Font.FontRegular,
                            color: Colors.black_color,
                            marginLeft: (mobileW * 3.5) / 100,
                          }}
                        >
                          {Lang_chg.nonationality}
                        </Text>
                      </View>
                    )}
                  </View>
                </KeyboardAwareScrollView>
              </SafeAreaView>
            </View>
          </Modal>
          {/* -------------modalPosition ----------- */}
          <Modal
            animationType="slide"
            transparent
            visible={this.state.modalPosition}
            onRequestClose={() => {
              this.setState({ modalPosition: false });
            }}
          >
            <SafeAreaView
              style={{ flex: 1, backgroundColor: Colors.white_color }}
            >
              <StatusBar
                hidden={false}
                backgroundColor={Colors.white_color}
                translucent={false}
                barStyle="dark-content"
                networkActivityIndicatorVisible={true}
              />

              <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
                <View
                  style={{
                    backgroundColor: Colors.theme_color,
                    height: (mobileH * 9) / 100,
                    flexDirection: "row",
                    alignItems: "center",
                    width: mobileW,
                  }}
                >
                  <TouchableOpacity
                    style={{
                      width: (mobileW * 14) / 100,
                      height: (mobileW * 9) / 100,
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: (mobileW * 4.5) / 100,
                    }}
                    onPress={() => this.setState({ modalPosition: false })}
                  >
                    <Image
                      resizeMode="contain"
                      style={{
                        width: (mobileW * 5) / 100,
                        height: (mobileW * 5) / 100,
                      }}
                      source={localimag.back}
                    ></Image>
                  </TouchableOpacity>
                  <View
                    style={{
                      width: (mobileW * 74) / 100,
                      alignItems: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: (mobileW * 5) / 100,
                        fontFamily: Font.FontSemiBold,
                        color: Colors.whiteColor,
                      }}
                    >
                      {Lang_chg.PositionPlayingField[config.language]}
                    </Text>
                  </View>
                </View>

                <KeyboardAwareScrollView
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={{
                    width: mobileW,
                    height: mobileH,
                    alignItems: "center",
                    borderTopRightRadius: (mobileW * 2) / 100,
                    borderTopLeftRadius: (mobileW * 2) / 100,
                    backgroundColor: Colors.whiteColor,
                  }}
                  keyboardShouldPersistTaps="handled"
                >
                  {this.state.positionArr != "NA" ? (
                    <FlatList
                      data={this.state.positionArr}
                      renderItem={({ item, index }) => (
                        <View>
                          <TouchableOpacity
                            onPress={() =>
                              this.selectBestProfile(item.position_id)
                            }
                            style={styles.ComomFlexDirection}
                          >
                            <View style={styles.justifyContentStyle}>
                              <Text
                                style={[
                                  styles.Labeltxt,
                                  { marginTop: (mobileH * 2.5) / 100 },
                                ]}
                              >
                                {item.position}
                              </Text>
                              {item.status == true && (
                                <Image
                                  source={localimag.Greencheck}
                                  resizeMode="contain"
                                  style={styles.Check}
                                />
                              )}
                            </View>
                          </TouchableOpacity>
                          <View style={styles.BottomLine1}></View>
                        </View>
                      )}
                    />
                  ) : (
                    <View
                      style={{
                        width: (mobileW * 90) / 100,
                        alignSelf: "center",
                        alignItems: "center",
                        marginTop: (mobileH * 10) / 100,
                      }}
                    >
                      <Text
                        style={{
                          fontSize: (mobileW * 3.5) / 100,
                          fontFamily: Font.FontRegular,
                          color: Colors.black_color,
                          marginLeft: (mobileW * 3.5) / 100,
                        }}
                      >
                        {Lang_chg.no_division}
                      </Text>
                    </View>
                  )}
                </KeyboardAwareScrollView>
              </View>
            </SafeAreaView>
          </Modal>
        </SafeAreaView>
      </View>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteColor,
  },
  HeaderImages: {
    width: (mobileW * 7.5) / 100,
    height: (mobileW * 7.5) / 100,
  },
  HeaderImages1: {
    width: (mobileW * 10) / 100,
    height: (mobileW * 10) / 100,
    borderRadius: (mobileW * 5) / 100,
    backgroundColor: "red",
    borderWidth: (mobileW * 0.4) / 100,
    borderColor: Colors.whiteColor,
  },
  HeaderText: {
    fontSize: (mobileW * 4) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
    marginLeft: (mobileW * 1) / 100,
  },
  HeaderText1: {
    fontSize: (mobileW * 3.1) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.whiteColor,
    width: (mobileW * 55) / 100,
  },
  Labeltxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginRight: (mobileW * 2) / 100,
  },
  ComomFlexDirection: {
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: (mobileH * 0.8) / 100,
    marginTop: (mobileH * 2.5) / 100,
    // backgroundColor: 'red'
  },
  justifyContentStyle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignSelf: "center",
    alignItems: "center",
    width: (mobileW * 90) / 100,
  },

  ViewAlltxt: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
  },
  RecruiterView: {
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    backgroundColor: Colors.whiteColor,
    width: (mobileW * 41) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    alignSelf: "center",
    paddingVertical: (mobileH * 2) / 100,
    //marginRight: mobileW * 5 / 100,
    marginBottom: (mobileW * 2) / 100,
  },
  RecruiterView1: {
    width: (mobileW * 36) / 100,
    alignItems: "center",
  },
  Nametxt: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    marginTop: (mobileH * 0.9) / 100,
  },
  Emailtxt: {
    fontSize: (mobileW * 2.8) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
  },
  LinearButton: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.6) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 8) / 100,
  },
  Buttontxt: {
    fontSize: (mobileW * 2.5) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.whiteColor,
  },
  ProposalView: {
    width: (mobileW * 92) / 100,
    borderRadius: (mobileW * 2) / 100,
    alignItems: "center",
    paddingVertical: (mobileH * 2) / 100,
    marginRight: (mobileW * 1) / 100,
    marginTop: (mobileH * 3) / 100,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  RejectBox: {
    paddingHorizontal: (mobileW * 2) / 100,
    paddingVertical: (mobileH * 0.4) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: (mobileW * 15) / 100,
    borderColor: Colors.Red1,
    borderWidth: 1,
    marginLeft: (mobileW * 1) / 100,
  },
  realestateBox: {
    width: (mobileW * 92) / 100,
    paddingBottom: (mobileW * 3) / 100,
    alignSelf: "center",
    borderRadius: (mobileW * 3) / 100,
    marginTop: (mobileW * 2) / 100,
    backgroundColor: Colors.white_color,
    alignItems: "center",
    shadowColor: "#000000",
    marginBottom: (mobileW * 2) / 100,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.17,
    shadowRadius: 3.05,
    elevation: 4,
  },
  realestateImage: {
    width: (mobileW * 92) / 100,
    height: (mobileW * 36) / 100,
    borderTopLeftRadius: (mobileW * 3) / 100,
    borderTopRightRadius: (mobileW * 3) / 100,
  },
  SaleViewProperty: {
    width: (mobileW * 43) / 100,
    height: (mobileW * 16) / 100,
    borderRadius: (mobileW * 2.5) / 100,
    borderWidth: (mobileW * 0.1) / 100,
    borderColor: Colors.black,
  },
  SaleViewProperty1: {
    flexDirection: "row",
    width: (mobileW * 29) / 100,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: (mobileH * 1.5) / 100,
  },
  estatehomeImage: {
    width: (mobileW * 6.5) / 100,
    height: (mobileW * 6.5) / 100,
  },
  KoloMuanitxt: {
    fontSize: (mobileW * 4.4) / 100,
    fontFamily: Font.FontSemiBold,
    color: Colors.black_color,
    paddingTop: (mobileH * 0.8) / 100,
  },
  KoloMuanitxt1: {
    fontSize: (mobileW * 3) / 100,
    fontFamily: Font.FontRegular,
    color: Colors.Grey1,
    paddingTop: (mobileH * 0.8) / 100,
  },
  Bayerntxt: {
    fontSize: (mobileW * 3.5) / 100,
    fontFamily: Font.FontMedium,
    color: Colors.black_color,
    paddingLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallImage: {
    height: (mobileW * 2) / 100,
    width: (mobileW * 2) / 100,
  },
  residentalSmalltxt: {
    fontSize: (mobileW * 2.7) / 100,
    color: Colors.grey,
    fontFamily: Font.Fontregular,
    marginLeft: (mobileW * 1.5) / 100,
  },
  residentalSmallView: {
    flexDirection: "row",
    alignItems: "center",
    paddingRight: (mobileW * 3) / 100,
  },
  BottomLine: {
    width: "100%",
    alignSelf: "center",
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.greyColor,
  },
  ArrowStyle: {
    width: (mobileW * 4) / 100,
    height: (mobileW * 5) / 100,
    resizeMode: "contain",
  },
  image: {
    marginLeft: (-mobileW * 0.5) / 100,
    width: (mobileW * 4) / 100,
    height: (mobileW * 4) / 100,
    resizeMode: "contain",
  },
  ViewText: {
    flexDirection: "row",
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    justifyContent: "center",
    alignItems: "center",
    //padding: mobileW * 0.2 / 100,
  },
  Check: {
    height: (mobileW * 4) / 100,
    width: (mobileW * 4) / 100,
    marginTop: (mobileH * 3) / 100,
  },
  BottomLine1: {
    borderBottomWidth: 0.8,
    borderBottomColor: Colors.Grey3,
    width: (mobileW * 90) / 100,
    alignSelf: "center",
    paddingTop: (mobileH * 0.7) / 100,
  },
});
