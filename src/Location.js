import React, { Component } from "react";
import {
  Modal,
  Keyboard,
  BackHandler,
  Text,
  View,
  StatusBar,
  PermissionsAndroid,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from "react-native";
import {
  Colors,
  mediaprovider,
  msgProvider,
  config,
  mobileW,
  mobileH,
  Font,
  localStorage,
  localimag,
  Currentltlg,
  Lang_chg,
  validation,
  consolepro,
} from "../src/Provider/utilslib/Utils";
import Icon2 from "react-native-vector-icons/Entypo";

import Geolocation from "@react-native-community/geolocation";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { GooglePlacesAutocomplete } from "react-native-google-places-autocomplete";

import HideWithKeyboard from "react-native-hide-with-keyboard";
const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const border = 35;
export default class Location extends Component {
  constructor(props) {
    super(props);
    this.state = {
      latitude: config.latitude,
      longitude: config.longitude,
      latdelta: "0.0922",
      longdelta: "0.0421",
      address: "",
      address2: "",
      addressbar2: false,
      user_address_lat: config.latitude,
      user_address_long: config.longitude,
    };
    // this.getlatlong()
    this._didFocusSubscription = props.navigation.addListener(
      "focus",
      (payload) =>
        BackHandler.addEventListener("hardwareBackPress", this.handleBackPress)
    );
  }
  componentDidMount() {
    consolepro.consolelog("i am in location");
    this.props.navigation.addListener("focus", () => {
      this.setState({ address: "", address2: "" });

      if (global.map_status == "Home") {
        consolepro.consolelog("global.map_status", global.map_status);
        this.checkGlobalLocation();
      } else {
        this.getlatlong();
      }

      // this.getcurrentlatlogn();
    });
    this._willBlurSubscription = this.props.navigation.addListener(
      "blur",
      (payload) =>
        BackHandler.removeEventListener(
          "hardwareBackPress",
          this.handleBackPress
        )
    );
  }
  checkGlobalLocation = () => {
    consolepro.consolelog("I am in check global location...");
    consolepro.consolelog({
      global_user_address_home,
      global_user_address_lat_home,
      global_user_address_long_home,
    });

    if (global_user_address_home != "NA") {
      this.setState({
        address: global_user_address_home,
        address2: global_user_address_home,
        latitude: global_user_address_lat_home,
        longitude: global_user_address_long_home,
      });
      config.latitude = global_user_address_lat_home;
      config.longitude = global_user_address_long_home;
      this.GooglePlacesRef.setAddressText(global_user_address_home);
    } else {
      this.getlatlong();
    }
  };
  handleBackPress = () => {
    this.props.navigation.goBack();
    return true;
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
    console.log("position1234", position);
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
        // let details = responseJson
        // let data2 = { 'latitude': details.geometry.location.lat, 'longitude': details.geometry.location.lng, 'address': details.formatted_address, 'city': city, 'administrative_area_level_1': administrative_area_level_1 }
        //  this.setState({current_location:details.formatted_address})
        // this.GooglePlacesRef && this.GooglePlacesRef.setAddressText(details.formatted_address)
        // this.setState({latitude: latitude,
        //                longitude: longitude,
        //                addressselected: details.formatted_address,
        //                address:details.formatted_address
        //              })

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

  // getcurrentlatlogn=async()=>{

  //   let permission= await localStorage.getItemString('permission')

  //   if(permission!='denied')
  //    {
  //     var that =this;
  //     //Checking for the permission just after component loaded
  //     if(Platform.OS === 'ios'){
  //     this.callLocation(that);
  //   }else{

  //     // this.callLocation(that);
  //     async function requestLocationPermission() {
  //       try {
  //         const granted = await PermissionsAndroid.request(
  //              PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,{
  //             'title': 'Location Access Required',
  //             'message': 'This App needs to Access your location'
  //           }
  //         )

  //         console.log('granted',PermissionsAndroid.RESULTS.GRANTED)
  //         if (granted === PermissionsAndroid.RESULTS.GRANTED) {

  //             that.callLocation(that);
  //         } else {
  //           alert('per_fail')
  //            let position={'coords':{'latitude':that.state.latitude,'longitude':that.state.longitude}}
  //            localStorage.setItemString('permission','denied')
  //            that.getalldata(position)
  //       }} catch (err) { console.warn(err) }
  //         }
  //       requestLocationPermission();
  //     }
  //   } else{
  //     let position={'coords':{'latitude':config.latitude,'longitude':config.longitude}}
  //     this.getalldata(position)
  //   }

  // }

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

  // getadddressfromlatlong=(event)=>{
  //   // +'&language=ar&region=SA'

  //   console.log('event',event)
  //   console.log('https://maps.googleapis.com/maps/api/geocode/json?address=' + event.latitude + ',' + event.longitude + '&key=' + config.mapkey)
  //   fetch('https://maps.googleapis.com/maps/api/geocode/json?address=' + event.latitude + ',' + event.longitude + '&key='+config.mapkey)
  //         .then((response) => response.json())
  //           .then((resp) => {
  //             console.log('ADDRESS GEOCODE is BACK!! => ', resp);
  //             if(resp.results.length>0)
  //             {

  //             console.log('ADDRESS GEOCODE is BACK!! => ', resp.results[0]);
  //             let responseJson=resp.results[0]
  //             let city='unknown';
  //             for(let i=0; i<responseJson.address_components.length; i++)
  //             {
  //                 if(responseJson.address_components[i].types[0]=="locality")
  //                 {
  //                    city=responseJson.address_components[i].long_name
  //                 }
  //             }
  //             let details=responseJson
  //            let  data2={'latitude':details.geometry.location.lat,'longitude':details.geometry.location.lng,'address':details.formatted_address,'city':city}
  //                let data3={'lat':details.geometry.location.lat,'lon':details.geometry.location.lng,'isp':details.formatted_address,'city':city}
  //                  localStorage.setItemObject('currenLatlong',data3)
  //                  selleraddress1=data2

  //               console.log('city',city)
  //               this.GooglePlacesRef && this.GooglePlacesRef.setAddressText(details.formatted_address)
  //             this.setState({latdelta:event.latitudeDelta,longdelta:event.longitudeDelta,latitude:event.latitude,longitude:event.longitude,addressselected:details.formatted_address})
  //                 }
  //   })

  //   }

  // callLocation=async(that)=>{
  //   this.setState({loading:true})
  // localStorage.getItemObject('position').then((position)=>{

  //   console.log('position',position)
  //  if(position!=null)
  //  {

  //   var pointcheck1=0

  //   this.getalldata(position)
  //     Geolocation.getCurrentPosition(
  //       //Will give you the current location
  //           (position) => {

  //         localStorage.setItemObject('position',position)
  //         this.getalldata(position);
  //         pointcheck1=1
  //           },
  //         (error) => { let position={'coords':{'latitude':config.latitude,'longitude':config.longitude}}

  //         this.getalldata(position)},
  //         { enableHighAccuracy:true, timeout: 10000000, maximumAge: 10000 }
  //       );
  //       that.watchID = Geolocation.watchPosition((position) => {
  //       //Will give you the location on location change
  //          console.log('data',position);

  //          if(pointcheck1!=1)
  //          {
  //           localStorage.setItemObject('position',position)
  //           this.getalldata(position)
  //          }

  //        });

  //  }
  //  else{

  //   var pointcheck=0
  //     Geolocation.getCurrentPosition(
  //       //Will give you the current location
  //        (position) => {

  //        localStorage.setItemObject('position',position)

  //         this.getalldata(position)
  //         pointcheck=1
  //           },
  //         (error) => {let position={'coords':{'latitude':config.latitude,'longitude':config.longitude}}

  //         this.getalldata(position)},
  //         { enableHighAccuracy:true, timeout: 150000, maximumAge: 1000 }
  //       );

  //       that.watchID = Geolocation.watchPosition((position) => {

  //          //Will give you the location on location change
  //          console.log('data',position);
  //          if(pointcheck!=1)
  //          {
  //           localStorage.setItemObject('position',position)
  //           this.getalldata(position)
  //          }
  //        });

  //  }
  // })
  // }

  // getalldata=(position)=>{
  //   let longitude=position.coords.longitude
  //   let latitude=position.coords.latitude
  //     console.log('positionlatitude',latitude)
  //     console.log('positionlongitude',longitude)
  //     this.setState({latitude:latitude,longitude:longitude,loading:false})
  //     config.newlatitude=latitude;
  //           config.newlongitude=longitude;
  //           config.latitude=latitude
  //           config.longitude=longitude
  // this.getadddressfromlatlong({longitude:,latitude})

  //      }     // config.newaddress=details.formatted_address;

  done = () => {
    if (this.state.address != "") {
      let user_address = this.state.address;
      consolepro.consolelog("user_address1234", user_address);

      // if(global.map_status=='Home'){
      //   global.global_user_address_home = this.state.address
      //   global.global_user_address_lat_home = this.state.latitude
      //   global.global_user_address_long_home = this.state.longitude
      //   config.latitude=this.state.latitude
      //   config.longitude=this.state.longitude
      // }
      // else{
      global.user_address2 = this.state.address;
      global.user_address_lat = this.state.latitude;
      global.user_address_long = this.state.longitude;
      config.latitude = this.state.latitude;
      config.longitude = this.state.longitude;
      // }

      this.props.navigation.goBack();
    } else {
      msgProvider.toast(validation.enteraddress[config.language], "center");
      return false;
    }
  };
  goback = () => {
    this.props.navigation.goBack();
  };
  // getadddressfromlatlong = (event) => {
  //   if (this.state.makermove != 0) {
  //     fetch('https://maps.googleapis.com/maps/api/geocode/json?address=' + event.latitude + ',' + event.longitude + '&key=' + config.mapkey + '&language=' + config.maplanguage)

  //       .then((response) => response.json())
  //       .then((resp) => {
  //         let responseJson = resp.results[0]

  //         let city = '';
  //         let administrative_area_level_1 = '';
  //         for (let i = 0; i < responseJson.address_components.length; i++) {
  //           if (responseJson.address_components[i].types[0] == "locality") {
  //             city = responseJson.address_components[i].long_name
  //             break;
  //           }
  //           else if (responseJson.address_components[i].types[0] == "administrative_area_level_2") {
  //             city = responseJson.address_components[i].long_name
  //           }

  //         }
  //         for (let j = 0; j < responseJson.address_components.length; j++) {
  //           if (responseJson.address_components[j].types[0] == "administrative_area_level_1") {
  //             administrative_area_level_1 = responseJson.address_components[j].long_name
  //           }

  //         }
  //         let details = responseJson
  //         console.log(details)
  //         let data2 = { 'latitude': details.geometry.location.lat, 'longitude': details.geometry.location.lng, 'address': details.formatted_address, 'city': city, 'administrative_area_level_1': administrative_area_level_1 , 'administrative_area_level_2': administrative_area_level_2  }
  //         this.GooglePlacesRef && this.GooglePlacesRef.setAddressText(details.formatted_address)
  //         map_arr_address=data2
  //         this.setState({ latdelta: event.latitudeDelta, longdelta: event.longitudeDelta, latitude: event.latitude, longitude: event.longitude, addressselected: details.formatted_address })

  //       })

  //   }
  //   else {
  //     this.setState({ makermove: 1 })
  //   }

  // }
  livelocation = () => {
    this.getlatlong();
  };

  render() {
    return (
      <View style={{ flex: 1 }}>
        <View style={styles.container}>
          <SafeAreaView style={{ flex: 0 }} />
          <StatusBar
            hidden={false}
            backgroundColor={Colors.whiteColor}
            translucent={false}
            barStyle="dark-content"
            networkActivityIndicatorVisible={true}
          />
          <View style={styles.header_view}>
            <View style={styles.backIcon}>
              <TouchableOpacity
                activeOpacity={1.6}
                onPress={() => {
                  this.props.navigation.goBack();
                }}
              >
                <Image
                  style={{
                    width: (mobileW * 5) / 100,
                    height: (mobileW * 5) / 100,
                  }}
                  resizeMode="contain"
                  source={localimag.BackArrow}
                ></Image>
              </TouchableOpacity>
            </View>
            <View style={styles.headerText}>
              <Text
                style={{
                  width: "100%",
                  fontSize: (mobileW * 5.8) / 100,
                  color: "#000",
                  fontFamily: Font.FontSemiBold,
                  textAlign: "center",
                }}
              >
                {Lang_chg.location[config.language]}
              </Text>
            </View>
            {/* <View style={styles.headerText2}>
              <Text style={{width:'100%',fontSize:mobileW*4/100, color:'#000',fontFamily:Font.headerfamily,textAlign:'center' }}>{Lang_chg.clear[config.language]}</Text>
              </View> */}
          </View>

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
              <Marker.Animated
                coordinate={{
                  latitude: parseFloat(this.state.latitude),
                  longitude: parseFloat(this.state.longitude),
                  latitudeDelta: parseFloat(this.state.latdelta),
                  longitudeDelta: parseFloat(this.state.longdelta),
                }}
                isPreselected={true}
                onDragEnd={(e) => {
                  console.log("dragEnd", e.nativeEvent.coordinate);
                }}
                draggable
                title={
                  this.state.username != null
                    ? this.state.username
                    : "Guest user"
                }
                description={"Your are here location"}
              >
                <Image
                  source={localimag.pin}
                  style={{ height: 30, width: 30, resizeMode: "contain" }}
                />
              </Marker.Animated>
            </MapView>

            <View style={{ position: "absolute", width: "100%", top: 0 }}>
              <View style={{ flex: 1, paddingHorizontal: 20 }}>
                <GooglePlacesAutocomplete
                  placeholder={Lang_chg.search_location[config.language]}
                  textInputProps={{
                    placeholderTextColor: Colors.txtintxt_color,
                    clearButtonMode: false,
                  }}
                  minLength={1} // minimum length of text to search
                  autoFocus={false}
                  returnKeyType={"search"} // Can be left out for default return key https://facebook.github.io/react-native/docs/textinput.html#returnkeytype
                  //listViewDisplayed='auto' // true/false/undefined
                  listViewDisplayed={this.state.addressbar2}
                  fetchDetails={true}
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
                      console.log(responseJson.address_components[i].types[0]);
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
                        responseJson.address_components[i].types[0] == "country"
                      ) {
                        country = responseJson.address_components[i].long_name;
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
                    // components: 'country:USA'
                    // language of the results
                    //   types: '(cities)',  default: 'geocode'
                  }}
                  styles={{
                    textInputContainer: {
                      backgroundColor: "white",
                      width: mobileW,
                      marginTop: 0,
                      alignSelf: "center",
                      //   height: 42,
                      paddingVertical: (mobileH * 1) / 100,
                      alignItems: "flex-end",
                      borderRadius: 1,
                    },
                    textInput: {
                      //   marginLeft: 7,
                      marginRight: 10,
                      textAlign: "left",
                      fontFamily: Font.FontRegular,
                      height: 37,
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
                        bottom: 1.5,
                      }}
                    />
                  )}
                  renderRightButton={() => {
                    config.device_type == "android" && (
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
                            bottom: 1.5,
                          }}
                        />
                      </TouchableOpacity>
                    );
                  }}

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
                  this.getlatlong();
                  //this.livelocation()
                  //  this.GooglePlacesRef.setAddressText(""),
                  //  this.setState({ latitude: config.latitude, longitude: config.longitude})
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
      </View>
    );
  }
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  header_view: {
    width: (mobileW * 100) / 100,
    flexDirection: "row",
    paddingHorizontal: 6,

    alignItems: "center",
    height: (mobileH * 8) / 100,
    backgroundColor: "white",
    elevation: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    alignSelf: "center",
    marginBottom: config.device_type == "ios" ? 2 : 0,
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
