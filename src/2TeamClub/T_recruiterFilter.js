import React, { Component } from "react";
import {
  Text,
  Platform,
  PermissionsAndroid,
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
  validation,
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

import Geolocation from "@react-native-community/geolocation";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;
export default class T_recruiterFilter extends Component {
  _didFocusSubscription;
  _willBlurSubscription;

  constructor(props) {
    super(props);
    this.state = {
      headerList: [
        { id: 0, name: Lang_chg.location[config.language], status: true },
        { id: 1, name: Lang_chg.language[config.language], status: false },
      ],
      tabId: 0,
      user_id: "",
      filter_status: 0,

      refresh: false,

      location: "",
      latitude: config.latitude,
      longitude: config.longitude,
      latdelta: "0.0922",
      longdelta: "0.0421",
      address: "",
      address2: "",
      user_address_lat: config.latitude,
      user_address_long: config.longitude,

      language_id: "",
      language: "",
      language_arr: "",
      language_arr1: "",
    };
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }

  async componentDidMount() {
    consolepro.consolelog("iam create password");
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );

    this.focusListener = this.props.navigation.addListener(
      "focus",
      async () => {
        this.setState({ address: "", address2: "" });
        this.setAddress();
        let filter_data = await localStorage.getItemObject(
          "club_recruiters_arr"
        );
        consolepro.consolelog("filter_data", filter_data);
        if (filter_data != null) {
          if (filter_data.filter_apply == 1) {
            this.setState({
              language_id: filter_data.language_id,
            });
          } else {
            this.setState({
              location: filter_data.location,
              latitude: filter_data.latitude,
              longitude: filter_data.longitude,
              addressselected: filter_data.location,
            });

            this.GooglePlacesRef.setAddressText(filter_data.location);
          }
        }
      }
    );
    this.getlatlong();
    this.getlanguageArr();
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
  callLocation = async (that) => {
    this.setState({ loading: true });
    localStorage.getItemObject("position").then((position) => {
      console.log("position", position);
      if (position != null) {
        var pointcheck1 = 0;
        this.getalldata(position);
        Geolocation.getCurrentPosition(
          //Will give you the current location
          (position) => {
            localStorage.setItemObject("position", position);
            this.getalldata(position);
            pointcheck1 = 1;
          },
          (error) => {
            let position = {
              coords: {
                latitude: this.state.latitude,
                longitude: this.state.longitude,
              },
            };

            this.getalldata(position);
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 1000 }
        );
        that.watchID = Geolocation.watchPosition((position) => {
          //Will give you the location on location change
          console.log("data", position);

          if (pointcheck1 != 1) {
            localStorage.setItemObject("position", position);
            this.getalldata(position);
          }
        });
      } else {
        console.log("helo gkjodi");
        var pointcheck = 0;
        Geolocation.getCurrentPosition(
          //Will give you the current location
          (position) => {
            localStorage.setItemObject("position", position);

            this.getalldata(position);
            pointcheck = 1;
          },
          (error) => {
            let position = {
              coords: {
                latitude: this.state.latitude,
                longitude: this.state.longitude,
              },
            };

            this.getalldata(position);
          },
          { enableHighAccuracy: true, timeout: 15000, maximumAge: 1000 }
        );
        that.watchID = Geolocation.watchPosition((position) => {
          //Will give you the location on location change
          console.log("data", position);

          if (pointcheck != 1) {
            localStorage.setItemObject("position", position);
            this.getalldata(position);
          }
        });
      }
    });
  };
  getlatlong = async () => {
    let permission = await localStorage.getItemString("permission");
    if (permission != "denied") {
      var that = this;
      //Checking for the permission just after component loaded
      if (Platform.OS === "ios") {
        this.callLocation(that);
      } else {
        // this.callLocation(that);
        async function requestLocationPermission() {
          try {
            const granted = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
              {
                title: "Location Access Required",
                message: "This App needs to Access your location",
              }
            );
            console.log("grantedddddddd", PermissionsAndroid.RESULTS.GRANTED);
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
              that.callLocation(that);
            } else {
              let position = {
                coords: {
                  latitude: that.state.latitude,
                  longitude: that.state.longitude,
                },
              };
              localStorage.setItemString("permission", "denied");
              that.getalldata(position);
            }
          } catch (err) {
            console.warn(err);
          }
        }
        requestLocationPermission();
      }
    } else {
      let position = {
        coords: {
          latitude: this.state.latitude,
          longitude: this.state.longitude,
        },
      };
      this.getalldata(position);
    }
  };
  getalldata = (position) => {
    let longitude = position.coords.longitude;
    let latitude = position.coords.latitude;
    console.log("positionlatitude", latitude);
    console.log("positionlongitude", longitude);
    // this.getadddressfromlatlong({latitude:latitude,longitude:longitude, latitudeDelta:'0.0922',longitudeDelta:'0.0421'})
    this.setState({ latitude: latitude, longitude: longitude, loading: false });
    let event = {
      latitude: latitude,
      longitude: longitude,
      latitudeDelta: this.state.latdelta,
      longitudeDelta: this.state.longdelta,
    };
    this.getadddressfromlatlong(event);
  };
  getadddressfromlatlong = (event) => {
    // consolepro.consolelog('lati',this.state.latitude)
    // consolepro.consolelog('long',this.state.longitude)

    fetch(
      "https://maps.googleapis.com/maps/api/geocode/json?address=" +
        event.latitude +
        "," +
        event.longitude +
        "&key=" +
        config.mapkey +
        "&language=" +
        config.maplanguage
    )
      .then((response) => response.json())
      .then((resp) => {
        let responseJson = resp.results[0];
        // consolepro.consolelog('responseJson',responseJson)
        let city = "";
        let administrative_area_level_1 = "";
        for (let i = 0; i < responseJson.address_components.length; i++) {
          if (responseJson.address_components[i].types[0] == "locality") {
            city = responseJson.address_components[i].long_name;
            break;
          } else if (
            responseJson.address_components[i].types[0] ==
            "administrative_area_level_2"
          ) {
            city = responseJson.address_components[i].long_name;
          }
        }
        for (let j = 0; j < responseJson.address_components.length; j++) {
          if (
            responseJson.address_components[j].types[0] ==
            "administrative_area_level_1"
          ) {
            administrative_area_level_1 =
              responseJson.address_components[j].long_name;
          }
        }
        let details = responseJson;
        let data2 = {
          latitude: details.geometry.location.lat,
          longitude: details.geometry.location.lng,
          address: details.formatted_address,
          city: city,
          administrative_area_level_1: administrative_area_level_1,
        };
        this.setState({ add_location: data2 });

        consolepro.consolelog("responseJson1234", details.formatted_address);
        setTimeout(() => {
          this.GooglePlacesRef &&
            this.GooglePlacesRef.setAddressText(details.formatted_address);
        }, 50);

        this.setState({
          latdelta: event.latitudeDelta,
          longdelta: event.longitudeDelta,
          latitude: event.latitude,
          longitude: event.longitude,
          addressselected: details.formatted_address,
          address: details.formatted_address,
        });
        this.setState({ add_my_location: data2 });
        console.log("add_my_location", this.state.add_my_location);
      });
  };
  setMapRef = (map) => {
    this.map = map;
  };
  getCoordinates = (region) => {
    return {
      latitude: parseFloat(this.state.latitude),
      longitude: parseFloat(this.state.longitude),
      latitudeDelta: parseFloat(this.state.latdelta),
      longitudeDelta: parseFloat(this.state.longdelta),
    };
  };
  done = () => {
    if (this.state.address != "") {
      let user_address = this.state.address;
      consolepro.consolelog("user_address1234", user_address);

      config.latitude = this.state.latitude;
      config.longitude = this.state.longitude;

      this.getRecruiters(0);
    } else {
      msgProvider.toast(validation.enteraddress[config.language], "center");
      return false;
    }
  };
  livelocation = () => {
    this.getlatlong();
  };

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
  getView = (item, index) => {
    let category_arr = this.state.headerList;
    for (let i = 0; i < category_arr.length; i++) {
      category_arr[i].status = false;
    }
    category_arr[index].status = !category_arr[index].status;
    let id = category_arr[index].id;
    consolepro.consolelog("category_arr", category_arr);
    consolepro.consolelog("id", id);
    this.setState({
      headerList: category_arr,
      tabId: id,
    });
  };

  _searchlanguage = (textToSearch) => {
    let { nationality_arr } = this.state;
    this.setState({ search_language: textToSearch });
    let data1 = this.state.language_arr1;
    if (data1 != "NA") {
      consolepro.consolelog("data1", data1);
      if (data1 != "NA") {
        var text_data = textToSearch.toString().toLowerCase();
        let newData = data1.filter(function (item) {
          return item.language.toString().toLowerCase().indexOf(text_data) >= 0;
        });

        if (newData.length > 0) {
          this.setState({ language_arr: newData });
        } else if (newData.length <= 0) {
          this.setState({ language_arr: "NA" });
        }
      }
    }
  };
  selectlangugae = (item, index) => {
    let data1 = this.state.language_arr;
    let data2 = this.state.language_arr1;
    consolepro.consolelog({ data1, item });

    for (let i = 0; i < data1.length; i++) {
      data1[i].status = false;
    }
    for (let i = 0; i < data1.length; i++) {
      if (item.language_id == data1[i].language_id) {
        data1[i].status = true;
      }
    }
    this.setState({
      language_id: data1[index].language_id,
      language_arr: data1,
    });
  };

  continuelanguage = async () => {
    let language_id = this.state.language_id;

    if (language_id == "") {
      msgProvider.toast(msgText.emptylanguage[config.language], "center");
      return false;
    }

    this.getRecruiters(0);
  };
  getRecruiters = async (page) => {
    let user_id = await localStorage.getItemString("user_id");
    this.setState({ user_id: user_id });
    let url = "";
    if (this.state.tabId == 0) {
      url =
        config.baseURL +
        "search_recruiter_acc_to_location.php?user_id=" +
        user_id +
        "&latitude=" +
        this.state.latitude +
        "&longitude=" +
        this.state.longitude;
    } else {
      url =
        config.baseURL +
        "search_recruiter_acc_to_language.php?user_id=" +
        user_id +
        "&language_id=" +
        this.state.language_id;
    }

    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, page)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          this.setState({ refresh: false });

          var data = obj.recruiter_arr;
          if (data != "NA") {
            this.setState({ recruiter_arr: data, recruiter_arr1: data });
          } else {
            this.setState({ recruiter_arr: "NA", recruiter_arr1: "NA" });
          }

          let { latitude, longitude, location, language_id } = this.state;
          consolepro.consolelog({ latitude, longitude, location, language_id });
          let filter_data = "";
          let filter_apply = "";
          if (this.state.tabId == 0) {
            filter_apply = 0;
          } else {
            filter_apply = 1;
          }
          let data1 = {
            language_id: language_id,
            location: location,
            latitude: latitude,
            longitude: longitude,
            filter_arr: data,
            filter_apply: filter_apply,
          };
          filter_data = data1;
          localStorage.setItemObject("club_recruiters_arr", filter_data);
          this.props.navigation.goBack();
        } else {
          if (
            obj.active_status == 0 ||
            obj.account_active_status == 0 ||
            obj.active_status == "0"
          ) {
            config.checkUserDeactivate(this.props.navigation);
            return false;
          }
          setTimeout(() => {
            msgProvider.alert(
              msgTitle.information[config.language],
              obj.msg1[config.language],
              false
            );
            return false;
          }, 300);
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
  checkAddedlanguage = () => {
    consolepro.consolelog("i am in cusines  check");
    let { language_id, language_arr } = this.state;
    language_id = language_id.split(",");
    consolepro.consolelog({ language_id, language_arr });
    if (language_arr != "NA") {
      var lan_ids_len = language_id.length;
      consolepro.consolelog("lan_ids_len", lan_ids_len);
      var language_arr_len = language_arr.length;

      consolepro.consolelog({ lan_ids_len, language_arr_len });
      for (var i = 0; i < language_arr.length; i++) {
        language_arr[i].status = false;
      }

      for (var i = 0; i < language_arr_len; i++) {
        for (var j = 0; j <= language_id.length; j++) {
          if (language_arr[i].language_id == language_id[j]) {
            consolepro.consolelog("language_arr[i]----", language_arr[i]);
            consolepro.consolelog("language_id[j]----", language_id[j]);
            language_arr[i].status = true;
          }
        }
      }

      // return false
      consolepro.consolelog({ language_arr });
      this.setState({ language_arr: language_arr });
    }
  };
  getlanguageArr = async () => {
    let user_id = await localStorage.getItemString("user_id");
    if (user_id != null) {
      this.setState({ user_id: user_id });
    }
    let url = config.baseURL + "get_all_language.php?user_id=" + user_id;
    consolepro.consolelog("url", url);
    apifuntion
      .getApi(url, 1)
      .then((obj) => {
        consolepro.consolelog(obj);
        if (obj.success == "true") {
          consolepro.consolelog("obj", obj);
          var data = obj.language_arr;
          if (data != "NA") {
            for (let i = 0; i < data.length; i++) {
              data[i].status = false;
            }
            for (let i = 0; i < data.length; i++) {
              if (data[i].language_id == this.state.language_id) {
                data[i].status = true;
              }
            }

            this.setState({
              language_arr: data,
              language_arr1: obj.language_arr,
            });
          } else {
            this.setState({ language_arr: "NA", language_arr1: "NA" });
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
              paddingHorizontal: (mobileW * 2) / 100,
              width: mobileW,
              alignSelf: "center",
              flexDirection: "row",
              marginTop: (mobileW * 1) / 100,
            }}
          >
            <TouchableOpacity
              onPress={() => {
                this.props.navigation.goBack();
              }}
              style={{
                width: (mobileW * 10) / 100,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                source={localimag.BackArrow}
                style={{
                  height: (mobileW * 5) / 100,
                  width: (mobileW * 5) / 100,
                }}
              />
            </TouchableOpacity>
            <View
              style={{
                width: (mobileW * 70) / 100,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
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
            <TouchableOpacity
              onPress={() => {
                localStorage.removeItem("club_recruiters_arr"),
                  this.props.navigation.goBack();
              }}
              style={{
                width: (mobileW * 15) / 100,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{
                  fontSize: (mobileW * 3.5) / 100,
                  fontFamily: Font.FontBold,
                  color: Colors.black_color,
                  //marginTop: mobileH * 0.5 / 100,
                  textAlign: "center",
                }}
              >
                {Lang_chg.reset_txt[config.language]}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}>
            <FlatList
              data={this.state.headerList}
              contentContainerStyle={{
                paddingTop: (mobileW * 1) / 100,
                backgroundColor: "#fefefe",
                //    padt: mobileH * 1 / 100,
              }}
              horizontal={true}
              scrollEnabled={false}
              showsHorizontalScrollIndicator={false}
              renderItem={({ item, index }) => (
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => {
                    this.getView(item, index);
                  }}
                  style={{
                    justifyContent: "space-between",
                    width: (mobileW * 30) / 100,
                    flexDirection: "row",
                    marginTop: (mobileW * 1) / 100,
                    paddingVertical: (mobileH * 2) / 100,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      this.getView(item, index);
                    }}
                    activeOpacity={1}
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Image
                      source={
                        item.status == true
                          ? localimag.checkSelected
                          : localimag.grayDot
                      }
                      style={{
                        width: (mobileW * 5) / 100,
                        height: (mobileW * 5) / 100,
                      }}
                    ></Image>
                    <Text
                      style={{
                        fontSize: (mobileW * 3.5) / 100,
                        marginLeft: (mobileW * 2) / 100,
                        fontFamily: Font.FontMedium,
                        color: Colors.black_color,
                        textAlign: "center",
                      }}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                  {/* <TouchableOpacity activeOpacity={1} onPress={()=>this.setState({filter_status:0})} style={{flexDirection:'row',alignItems:'center',justifyContent:'center'}}>
            <Image source={this.state.filter_status==1?localimag.checkSelected:localimag.grayDot} style={{width:mobileW*5/100,height:mobileW*5/100}}></Image>
            <Text style={{fontSize: mobileW * 3.5/ 100,
                                 marginLeft:mobileW*2/100,
                                fontFamily: Font.FontMedium,
                                color: Colors.black_color ,
                                textAlign:'center',
                                }}>{Lang_chg.language[config.language]}
                    </Text>
         </TouchableOpacity> */}
                </TouchableOpacity>
              )}
            />
          </View>
          {/* Header end*/}
          {this.state.tabId == 0 ? (
            <View style={styles.container}>
              <SafeAreaView style={{ flex: 0 }} />
              <StatusBar
                hidden={false}
                backgroundColor={Colors.whiteColor}
                translucent={false}
                barStyle="dark-content"
                networkActivityIndicatorVisible={true}
              />

              <View style={{ flex: 1 }}>
                <MapView
                  onPress={() => {
                    Keyboard.dismiss();
                  }}
                  followsUserLocation={true}
                  style={{ flex: 1 }}
                  region={this.getCoordinates(this)}
                  zoomEnabled={true}
                  provider={PROVIDER_GOOGLE}
                  minZoomLevel={2}
                  maxZoomLevel={20}
                  rotateEnabled={true}
                  pitchEnabled={true}
                  showsUserLocation={true}
                  userLocationPriority="high"
                  moveOnMarkerPress={true}
                  //   showsMyLocationButton={true}
                  showsScale={true} // also this is not working
                  showsCompass={true} // and this is not working
                  showsPointsOfInterest={true} // this is not working either
                  showsBuildings={true} // and finally, this isn't working either
                  onMapReady={this.onMapReady}
                  // onRegionChangeComplete={(event) => { this.getadddressfromlatlong(event) }}
                  draggable
                  ref={this.setMapRef}
                >
                  {/* <Marker.Animated
        coordinate={{
          latitude: parseFloat(this.state.latitude),
          longitude: parseFloat(this.state.longitude),
          latitudeDelta: parseFloat(this.state.latdelta),
          longitudeDelta: parseFloat(this.state.longdelta),
        }}
        isPreselected={true}
        onDragEnd={(e) => { console.log("dragEnd", (e.nativeEvent.coordinate)) }}
        draggable
        title={this.state.username != null ? this.state.username : 'Guest user'}
        description={'Your are here location'}

      >
        <Image source={localimag.pin} style={{ height: 30, width: 30, resizeMode: 'contain', }} />
      </Marker.Animated> */}
                </MapView>

                <View style={{ position: "absolute", width: "100%", top: 0 }}>
                  <View style={{ flex: 1, paddingHorizontal: 20 }}>
                    <GooglePlacesAutocomplete
                      placeholder={Lang_chg.search_location[config.language]}
                      minLength={1} // minimum length of text to search
                      autoFocus={false}
                      returnKeyType={"search"} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
                      listViewDisplayed="auto" // true/false/undefined
                      fetchDetails={true}
                      textInputProps={{
                        placeholderTextColor: Colors.txtintxt_color,
                        // returnKeyType: "search"
                        clearButtonMode: false,
                      }}
                      ref={(instance) => {
                        this.GooglePlacesRef = instance;
                      }}
                      renderDescription={(row) => row.description} // custom description render
                      onPress={(data, details = null) => {
                        let responseJson = details;
                        console.log(details);
                        let city = "";
                        let administrative_area_level_1 = "";
                        let country = "";
                        for (
                          let i = 0;
                          i < responseJson.address_components.length;
                          i++
                        ) {
                          console.log(
                            responseJson.address_components[i].types[0]
                          );
                          if (
                            responseJson.address_components[i].types[0] ==
                            "locality"
                          ) {
                            city = responseJson.address_components[i].long_name;
                            // break;
                          } else if (
                            responseJson.address_components[i].types[0] ==
                            "administrative_area_level_2"
                          ) {
                            city = responseJson.address_components[i].long_name;
                          } else if (
                            responseJson.address_components[i].types[0] ==
                            "country"
                          ) {
                            country =
                              responseJson.address_components[i].long_name;
                          }
                        }
                        for (
                          let j = 0;
                          j < responseJson.address_components.length;
                          j++
                        ) {
                          if (
                            responseJson.address_components[j].types[0] ==
                            "administrative_area_level_1"
                          ) {
                            administrative_area_level_1 =
                              responseJson.address_components[j].long_name;
                          }
                        }
                        let data2 = {
                          latitude: details.geometry.location.lat,
                          longitude: details.geometry.location.lng,
                          address: details.formatted_address,
                          city: city,
                          administrative_area_level_1: administrative_area_level_1,
                          country: country,
                        };
                        // map_arr_address=data2
                        this.setState({
                          latitude: details.geometry.location.lat,
                          longitude: details.geometry.location.lng,
                          address: details.formatted_address,
                          address2: country,
                        });
                      }}
                      // getDefaultValue={() => {
                      //   return  mapaddress!='NA'?mapaddress.address:'' // text input default value
                      // }}
                      query={{
                        // available options: https://developers.google.com/places/web-service/autocomplete

                        key: config.mapkey,
                        language: "en",
                        // components: 'country:Ind'
                        // language of the results
                        //   types: '(cities)',  default: 'geocode'
                      }}
                      styles={{
                        textInputContainer: {
                          backgroundColor: "white",
                          width: (mobileW * 93) / 100,
                          marginTop: (mobileH * 3) / 100,
                          alignSelf: "center",
                          // height: 35,
                          // paddingVertical: mobileH * 1 / 100,
                          justifyContent: "center",
                          alignItems: "center",
                          borderRadius: (mobileW * 50) / 100,
                        },
                        textInput: {
                          //   marginLeft: 7,
                          top: (mobileH * 0.3) / 100,
                          marginRight: 10,
                          textAlign: "left",
                          fontFamily: Font.FontRegular,
                          height: 34,
                          //   borderRadius: 10,
                          color: Colors.black_color,
                          fontSize: 16,
                        },
                        predefinedPlacesDescription: {
                          color: Colors.theme_color,
                        },
                        description: {
                          fontFamily: Font.FontRegular,
                          color: Colors.black_color,
                        },
                        container: {
                          borderRadius: 10,
                        },
                        poweredContainer: {
                          backgroundColor: Colors.whiteColor,
                          borderRadius: 15,
                          color: "red",
                        },
                        listView: {
                          backgroundColor: "#FFFFFF",
                          marginTop: 30,
                          borderRadius: 15,
                        },
                      }}
                      currentLocation={false} // Will add a 'Current location' button at the top of the predefined places list
                      currentLocationLabel="Current location"
                      nearbyPlacesAPI="GooglePlacesSearch" // Which API to use: GoogleReverseGeocoding or GooglePlacesSearch
                      GoogleReverseGeocodingQuery={
                        {
                          // available options for GoogleReverseGeocoding API : https://developers.google.com/maps/documentation/geocoding/intro
                        }
                      }
                      GooglePlacesSearchQuery={{
                        // available options for GooglePlacesSearch API : https://developers.google.com/places/web-service/search
                        rankby: "distance",
                        types: "food",
                      }}
                      filterReverseGeocodingByTypes={[
                        "locality",
                        "administrative_area_level_3",
                        "postal_code",
                        "sublocality",
                        "country",
                      ]} // filter the reverse geocoding results by types - ['locality', 'administrative_area_level_3'] if you want to display only cities
                      //   predefinedPlaces={[homePlace, workPlace]}
                      debounce={100}
                      renderLeftButton={() => (
                        <Image
                          resizeMode="contain"
                          source={localimag.SearchIcon}
                          style={{
                            width: (mobileW * 6) / 100,
                            height: (mobileW * 6) / 100,
                            alignSelf: "center",
                            paddingRight: 10,
                            marginLeft: (mobileW * 3) / 100,
                            top: (mobileH * 0.3) / 100,
                          }}
                        />
                      )}
                      renderRightButton={() => (
                        <TouchableOpacity
                          activeOpacity={0.7}
                          style={{
                            alignSelf: "center",
                            alignItems: "center",
                            justifyContent: "center",
                            paddingRight: 10,
                            height: 37,
                            bottom: 1.5,
                          }}
                          onPress={() => {
                            this.GooglePlacesRef.setAddressText("");
                            this.setState({
                              addressselected: "Search location",
                              address2: "",
                              address: "",
                            });
                          }}
                        >
                          {/* <Icon2 name='circle-with-cross' size={25} color='#c2cfc4' style={{ alignSelf: 'center' }} /> */}
                          <Image
                            resizeMode="contain"
                            source={localimag.cancel}
                            style={{
                              width: (mobileW * 5) / 100,
                              height: (mobileW * 5) / 100,
                              alignSelf: "center",
                              paddingRight: 10,
                              marginLeft: (mobileW * 3) / 100,
                              top: (mobileH * 0.3) / 100,
                            }}
                          />
                        </TouchableOpacity>
                      )}

                      // renderRightButton={() => (config.device_type == 'android' ?<TouchableOpacity style={{ alignSelf: 'center', paddingRight: 10 }} onPress={() => { this.GooglePlacesRef.setAddressText(""); this.setState({ addressselected: 'search',address2:'',address:'' }) }}>
                      // <Icon2 name='circle-with-cross' size={25} color='#c2cfc4' style={{ alignSelf: 'center' }} />
                      // </TouchableOpacity> : null)}
                      //   <Image source={require('./icons/location.png')} style={{alignContent:'center',alignSelf:'center',resizeMode:'contain',width:20,height:20,marginLeft:10}}/>}
                    />
                  </View>
                </View>
              </View>
              <HideWithKeyboard>
                <View
                  style={{
                    position: "absolute",
                    right: 40,
                    bottom: 150,
                    width: (mobileW * 20) / 100,
                    alignSelf: "center",
                  }}
                >
                  <TouchableOpacity
                    onPress={() => {
                      this.livelocation(),
                        this.GooglePlacesRef.setAddressText(""),
                        this.setState({
                          latitude: config.latitude,
                          longitude: config.longitude,
                        });
                    }}
                    activeOpacity={0.9}
                    style={{ height: (mobileH * 5) / 100 }}
                  >
                    <Image
                      style={{
                        resizeMode: "contain",
                        width: "100%",
                        height: (mobileH * 7.5) / 100,
                        marginLeft: (mobileH * 4) / 100,
                      }}
                      source={localimag.locate}
                    ></Image>
                  </TouchableOpacity>
                </View>

                <View
                  style={{
                    position: "absolute",
                    bottom: 0,
                    width: windowWidth,
                    paddingHorizontal: 30,
                  }}
                >
                  <View
                    style={{
                      borderRadius: 30,
                      // marginBottom: 10
                    }}
                  >
                    {/* <TouchableOpacity onPress={() => {  }} style={{
          justifyContent: 'center', alignItems: 'center', borderRadius: 10, paddingTop: windowWidth * 3 / 100,
          paddingBottom: windowWidth * 3 / 100, alignItems: 'center', flexDirection: 'row'
        }}>
          <Text style={{ fontSize: windowWidth * 5 / 100, fontFamily: Font.Bold_font, color: 'white', justifyContent: 'center', alignSelf: 'center' }}>{Lang_chg.txt_Submit[config.language]}</Text>
       
        </TouchableOpacity> */}

                    <View style={{ marginTop: (windowHeight * 4.5) / 100 }}>
                      <TouchableOpacity
                        activeOpacity={1.6}
                        onPress={() => {
                          this.done();
                        }}
                        style={{
                          width: (mobileW * 60) / 100,
                          paddingVertical: (mobileW * 3) / 100,
                          alignSelf: "center",
                          borderRadius: (mobileW * 8) / 100,
                          backgroundColor: Colors.theme_color,
                          shadowColor: Colors.theme_color,
                          position: "absolute",
                          bottom:
                            config.device_type == "ios"
                              ? (mobileH * 2) / 100
                              : (mobileW * 20) / 100,
                          shadowOffset: { width: 1, height: 1 },
                          shadowOpacity: 0.5,
                          shadowRadius: 2,
                          elevation: 3,
                        }}
                      >
                        <Text
                          style={{
                            fontFamily: Font.button_font,
                            color: Colors.whiteColor,
                            fontSize: Font.buttontextsize,
                            textAlign: "center",
                          }}
                        >
                          {Lang_chg.Continue[config.language]}
                        </Text>
                      </TouchableOpacity>
                      {/* <LinearGradient start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} colors={['#FA457E', '#7B49FF']} style={{ borderRadius: border, }}> */}
                      {/* <TouchableOpacity onPress={() => {this.done()}} activeOpacity={1} style={{ width: mobileW * 90 / 100, borderRadius: mobileW * 1 / 100, paddingVertical: mobileH * 1.5 / 100, backgroundColor: 'red', alignSelf: 'center', justifyContent: 'center', alignItems: 'center', }}>
              <Text style={{ color: Colors.whiteColor, fontSize: mobileW * 4 / 100, fontFamily: Font.fontsemibold }}>{Lang_chg.Continue[config.language]}</Text>
            </TouchableOpacity> */}

                      {/* <TouchableOpacity onPress={() => this.props.canclemap()} style={[{width:mobileW*90/100,borderRadius:mobileW*1/100,paddingVertical:mobileH*1.5/100,backgroundColor:'red',alignSelf:'center', justifyContent: 'center', alignItems: 'center', }]}>
          <Text style={{ color: Colors.whiteColor, fontSize: mobileW * 4 / 100, fontFamily: Font.FontSemiBold }}>Continue</Text>
        </TouchableOpacity>  */}

                      {/* </LinearGradient> */}
                    </View>
                  </View>
                </View>
              </HideWithKeyboard>
            </View>
          ) : (
            <View style={{ flex: 1, backgroundColor: Colors.whiteColor }}>
              <SafeAreaView style={styles.container}>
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
                  {/* <View
             style={{
               marginTop: mobileH * 3.5 / 100,
               // marginBottom: mobileH * 1.2 / 100,
               width: mobileW * 90 / 100, alignSelf: 'center',
               flexDirection: 'row',
               justifyContent: 'center',
               alignItems: 'center',
               height: mobileH * 6 / 100,
               borderRadius: mobileW * 7 / 100,
               borderColor: Colors.Grey2,
               borderWidth: mobileW * 0.1 / 100,
               backgroundColor: Colors.whiteColor
             }}>
             <View style={{
               alignItems: 'center',
               justifyContent: 'center',
             }}>
               <Image resizeMode='contain'
                 style={{
                   paddingLeft: mobileW * 6 / 100,
                   width: mobileW * 5 / 100,
                   height: mobileW * 5 / 100,
                 }}
                 source={localimag.SearchIcon}>
               </Image>
             </View>
             <TextInput
               keyboardType='default'
               returnKeyType="done"
               // onChangeText={(txt) => { this.search(txt, 1) }}
               maxLength={50}
               style={{
                 color: Colors.black_color,
                 width: mobileW * 65 / 100,
                 fontSize: mobileW * 3.75 / 100,
                 fontFamily: Font.FontMedium,
               }}
               onChangeText={(txt) => this._searchlanguage(txt)}
               ref={(input) => { this.search_language = input; }}
               placeholder={Lang_chg.SearchText[config.language]}
               placeholderTextColor={Colors.placeholder_color}
      
             >
             </TextInput>
             <TouchableOpacity 
                       onPress={()=>{ this.search_language.clear(), this.setState({
                           language_arr: this.state.language_arr1,

                       })}} 
                       style={{  width: '10%', alignItems:'flex-end',justifyContent:'center',paddingRight:mobileW*2/100}}>
                   <Image style={{ width: 15, height: 15, resizeMode: 'contain' }} source={localimag.gray_cancel}>
                   </Image>
                 </TouchableOpacity>
           </View> */}

                  <View
                    style={{ width: (mobileW * 90) / 100, alignSelf: "center" }}
                  >
                    {this.state.language_arr != "NA" ? (
                      <FlatList
                        data={this.state.language_arr}
                        contentContainerStyle={{
                          marginBottom: (mobileH * 5) / 100,
                        }}
                        renderItem={({ item, index }) => (
                          <View>
                            <TouchableOpacity
                              onPress={() => this.selectlangugae(item, index)}
                              style={styles.ComomFlexDirection}
                            >
                              {/* <Image source={item.image}
                         resizeMode='contain'
                         style={{ height: mobileW * 6 / 100,
                         width: mobileW * 6 / 100,}}
                       /> */}
                              <View style={styles.justifyContentStyle}>
                                <Text
                                  style={{
                                    fontSize: (mobileW * 3.5) / 100,
                                    fontFamily: Font.FontRegular,
                                    color: Colors.black_color,
                                    marginLeft: (mobileW * 2.5) / 100,
                                  }}
                                >
                                  {item.language}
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
                          {Lang_chg.nolangugae}
                        </Text>
                      </View>
                    )}
                  </View>
                </KeyboardAwareScrollView>
                <TouchableOpacity
                  activeOpacity={0.7}
                  onPress={() => this.continuelanguage()}
                  disabled={this.state.btn_status}
                  style={{
                    bottom: (mobileH * 10) / 100,
                    alignSelf: "center",
                    position: "absolute",
                    height: (mobileH * 7) / 100,
                    width: (mobileW * 90) / 100,
                    borderRadius: (mobileW * 3) / 100,
                    backgroundColor: Colors.theme_color,
                    opacity: this.state.btn_status == true ? 0.7 : null,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontFamily: Font.FontSemiBold,
                      fontSize: (mobileW * 4) / 100,
                      color: Colors.whiteColor,
                    }}
                  >
                    {Lang_chg.Continue[config.language]}
                  </Text>
                </TouchableOpacity>
              </SafeAreaView>
            </View>
          )}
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

  backIcon: {
    width: "10%",
    alignItems: "center",
  },
  headerText: {
    width: "75%",
    alignItems: "center",
  },
});
