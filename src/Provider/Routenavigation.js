import React, {Component} from 'react';
import {
  createStackNavigator,
  TransitionPresets,
  CardStyleInterpolators,
} from '@react-navigation/stack';

// dont change auth page start---
import Splash from '../Provider/Splash';
import Login from '../Auth/Login';
import OtpVerification from '../Auth/OtpVerification';
import Forgotpassword from '../Auth/Forgotpassword';
import Contentpage from '../Auth/Contentpage';
import Setting from '../Auth/Settings';
import Contactus from '../Auth/Contactus';
import Changepassword from '../Auth/Changepassword';
import DeleteAccount from '../Auth/DeleteAccount';
import ForgotOtpVerify from '../Auth/ForgotOtpVerify';
import CreatePassword from '../Auth/CreatePassword';
import Signup from '../Auth/Signup';
import Faq from '../Auth/Faq';
import Notification from '../Auth/Notification';
import Sectionlist from '../Auth/Sectionlist';
import Location from '../Location';

//-------for chat section start ------------
import Chat from '../ChatProvider/Chat';
import Inbox from '../ChatProvider/Inbox';
import ViewImage from '../ChatProvider/ViewImage';
import ChatReport from '../ChatProvider/ChatReport';

//------- for booking chat
import ChatBooking from '../ChatProvider/ChatBooking';
import InboxBooking from '../ChatProvider/InboxBooking';
//-------for chat section end ------------

// import Editprofile from '../Auth/Editprofile';

import Home from '../Home';

import SelectType from '../SelectType';
import SignupStep1CProfile from '../SignupStep1CProfile';
import Nationality from '../Nationality';
import SignupStep2CProfile from '../SignupStep2CProfile';
import SignupStep3CProfile from '../SignupStep3CProfile';
import SignupStep4CProfile from '../SignupStep4CProfile';
import SignupStep5CProfile from '../SignupStep5CProfile';
import SignupStep6BuySubscription from '../SignupStep6BuySubscription';
import SignupProfileCreateSuccessfull from '../SignupProfileCreateSuccessfull';
import BuySubscriptionSuccessfull from '../BuySubscriptionSuccessfull';

{
  /* ----------SoccerPlayer---------- */
}

import PlayerHome from '../1SoccerPlayes/PlayerHome';
import P_PaymentHistory from '../1SoccerPlayes/P_PaymentHistory';
import Club from '../1SoccerPlayes/Club';
import PlayerClubFilter from '../1SoccerPlayes/PlayerClubFilter';
import Recruiters from '../1SoccerPlayes/Recruiters';
import SendMessage from '../1SoccerPlayes/SendMessage';
import ProposalDetails from '../1SoccerPlayes/ProposalDetails';
import Filter from '../1SoccerPlayes/Filter';
import ProfileScoccerPlayer from '../1SoccerPlayes/ProfileSoccerPlayer';
import Proposals from '../1SoccerPlayes/Proposals';
import ProposalsDetails from '../1SoccerPlayes/ProposalsDetails';
import TransferPrice from '../1SoccerPlayes/TransferPrice';
import PlayerProfile from '../1SoccerPlayes/PlayerProfile';
import Messages from '../1SoccerPlayes/Messages';
import Chat1 from '../1SoccerPlayes/Chat1';
import VideoCall from '../1SoccerPlayes/VideoCall';
import VideoCall1 from '../1SoccerPlayes/VideoCall1';
import EditGeneralinfo from '../1SoccerPlayes/EditGeneralinfo';
import EditCarrer from '../1SoccerPlayes/EditCarrer';
import EditMedicalHistory from '../1SoccerPlayes/EditMedicalHistory';
import EditSkills from '../1SoccerPlayes/EditSkills';
import SubscriptionHistory from '../1SoccerPlayes/SubscriptionHistory';
import ClubDetail from '../1SoccerPlayes/ClubDetail';
import SendProposal from '../1SoccerPlayes/SendProposal';
import SendProposalSucess from '../1SoccerPlayes/SendProposalSucess';
import ProposalBy_TeamClub from '../1SoccerPlayes/ProposalBy_TeamClub';
import Proposal_By_Me from '../1SoccerPlayes/Proposal_By_Me';
import Add_News_Videos from '../1SoccerPlayes/Add_News_Videos';
import NotificationPlayer from '../1SoccerPlayes/NotificationPlayer';
import PlayerOpenToNegotiate from '../1SoccerPlayes/PlayerOpenToNegotiate';
import AskMoreInformation from '../1SoccerPlayes/AskMoreInformation';
import ProposalRejectByPlayer from '../1SoccerPlayes/ProposalRejectByPlayer';
import P_submit_details from '../1SoccerPlayes/P_submit_details';
// team/club
import TeamHome from '../2TeamClub/TeamHome';
import T_ViewAllRecentProposal from '../2TeamClub/T_ViewAllRecentProposal';
import TeamRecruiters from '../2TeamClub/TeamRecruiters';
import T_SendMsg from '../2TeamClub/T_SendMsg';
import T_clubs from '../2TeamClub/T_clubs';
import T_ClubDetails from '../2TeamClub/T_ClubDetails';
import T_ClubProfileDetail from '../2TeamClub/T_ClubProfileDetail';
import T_CounterOffer from '../2TeamClub/T_CounterOffer';
import T_Players from '../2TeamClub/T_Players';
import T_SavedPlayers from '../2TeamClub/T_SavedPlayers';
import T_PlayersDeatil from '../2TeamClub/T_PlayersDeatil';
import T_PlayersDeatilCopy from '../2TeamClub/T_PlayersDeatilCopy';
import T_proposals from '../2TeamClub/T_proposals';
import T_ProposalsDetail from '../2TeamClub/T_ProposalsDetail';
import ProposalByPlayer_throughRecruiter from '../2TeamClub/ProposalByPlayer_throughRecruiter';
import T_SubmitQue from '../2TeamClub/T_SubmitQue';
import T_ProposalDetailPlayer from '../2TeamClub/T_ProposalDetailPlayer';
import T_VideoCall from '../2TeamClub/T_VideoCall';
import T_ScheduledMeetDetails from '../2TeamClub/T_ScheduledMeetDetails';
import T_ProposalByMeDetail from '../2TeamClub/T_ProposalByMeDetail';
import T_VideoCall1 from '../2TeamClub/T_VideoCall1';
import T_ScheduleMeetDetails1 from '../2TeamClub/T_ScheduleMeetDetails1';
import T_ProposalByRecruitersDetail from '../2TeamClub/T_ProposalByRecruitersDetail';
import T_ScheduleMeetDetailRecruiters from '../2TeamClub/T_ScheduleMeetDetailRecruiters';
import T_VideoCall2 from '../2TeamClub/T_VideoCall2';
import T_Profile from '../2TeamClub/T_Profile';
import T_Settings from '../2TeamClub/T_Settings';
import T_MarkAsOpenProfileForm from '../2TeamClub/T_MarkAsOpenProfileForm';
import T_ProposalByClubsDetails from '../2TeamClub/T_ProposalByClubsDetails';
import T_ProposalByClubRequestsDetail from '../2TeamClub/T_ProposalByClubRequestsDetail';
import AddJobs from '../2TeamClub/AddJobs';
import T_proposalDetailsByPlayer from '../2TeamClub/T_proposalDetailsByPlayer';
import T_PaymentHistory from '../2TeamClub/T_PaymentHistory';
//Recruiter
import R_SignupDetails from '../3Recruiter/R_SignupDetails';
import SelectedCandiddate from '../3Recruiter/SelectedCandiddate';
import R_Home from '../3Recruiter/R_Home';
import R_playersDetail from '../3Recruiter/R_playersDetail';
import R_ClubsDetails from '../3Recruiter/R_ClubsDetails';
import R_MyProject from '../3Recruiter/R_MyProject';
import R_MyProject_ClubDetail from '../3Recruiter/R_MyProject_ClubDetail';
import R_Profile from '../3Recruiter/R_Profile';
import R_Edit_Profile from '../3Recruiter/R_Edit_Profile';
import R_Saved from '../3Recruiter/R_Saved';
import R_MyEarnings from '../3Recruiter/R_MyEarnings';
import R_Messages from '../3Recruiter/R_Messages';
import R_Create_New_Project from '../3Recruiter/R_Create_New_Project';
import R_Search_Candidate from '../3Recruiter/R_Search_Candidate';
import R_filter from '../3Recruiter/R_filter';
import R_AcceptedPlayersList from '../3Recruiter/R_AcceptedPlayersList';
import R_FilterHome from '../3Recruiter/R_FilterHome';
import HomeFilterApply from '../3Recruiter/HomeFilterApply';
import Video_play from '../Video_play';
import FavoriteRecruiters from '../2TeamClub/FavoriteRecruiters';
import T_recruiterFilter from '../2TeamClub/T_recruiterFilter';
import R_send_proposal from '../3Recruiter/R_send_proposal';
import R_ProjectDetails from '../3Recruiter/R_ProjectDetails';
// import Add_card from '../Add_card';
import Add_card from '../stripcode/src/Add_card';
import Payment_savecard from '../Payment_savecard';
import Your_card from '../Your_card';
import AddBankAccount from '../AddBankAccount';
import EditBackAccount from '../EditBackAccount';
import WithrawlRequest from '../3Recruiter/WithrawlRequest';
import reactnative from '../reactnative';
import BuySubscription from '../BuySubscription';

import ZegoVideoCall from '../ZegoVideoCall';

// import Search_bar from '../Comman_function/Search_bar';

// dont change auth page end---
const Stack = createStackNavigator();

const Stacknav = navigation => {
  return (
    <Stack.Navigator
      initialRouteName={'Splash'}
      screenOptions={{
        cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
      }}>
      <Stack.Screen
        name="Splash"
        component={Splash}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Login"
        component={Login}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="Signup"
        component={Signup}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="OtpVerification"
        component={OtpVerification}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Forgotpassword"
        component={Forgotpassword}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ForgotOtpVerify"
        component={ForgotOtpVerify}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="CreatePassword"
        component={CreatePassword}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="Setting"
        component={Setting}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Contentpage"
        component={Contentpage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Contactus"
        component={Contactus}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Changepassword"
        component={Changepassword}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="DeleteAccount"
        component={DeleteAccount}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Home"
        component={Home}
        options={{headerShown: false}}
      />
      <Stack.Screen name="Faq" component={Faq} options={{headerShown: false}} />
      <Stack.Screen
        name="Notification"
        component={Notification}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Sectionlist"
        component={Sectionlist}
        options={{headerShown: false}}
      />
      {/* for chat start  */}
      <Stack.Screen
        name="Chat"
        component={Chat}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ViewImage"
        component={ViewImage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ChatReport"
        component={ChatReport}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Inbox"
        component={Inbox}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ChatBooking"
        component={ChatBooking}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="InboxBooking"
        component={InboxBooking}
        options={{headerShown: false}}
      />
      {/* for chat end  */}

      <Stack.Screen
        name="SelectType"
        component={SelectType}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="SignupStep1CProfile"
        component={SignupStep1CProfile}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="Nationality"
        component={Nationality}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SignupStep2CProfile"
        component={SignupStep2CProfile}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="SignupStep3CProfile"
        component={SignupStep3CProfile}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="SignupStep4CProfile"
        component={SignupStep4CProfile}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="SignupStep5CProfile"
        component={SignupStep5CProfile}
        options={{headerShown: false, gestureEnabled: false}}
      />

      <Stack.Screen
        name="SignupStep6BuySubscription"
        component={SignupStep6BuySubscription}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="SignupProfileCreateSuccessfull"
        component={SignupProfileCreateSuccessfull}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="BuySubscriptionSuccessfull"
        component={BuySubscriptionSuccessfull}
        options={{headerShown: false, gestureEnabled: false}}
      />

      {/* ----------SoccerPlayer---------- */}

      <Stack.Screen
        name="PlayerHome"
        component={PlayerHome}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="P_PaymentHistory"
        component={P_PaymentHistory}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Club"
        component={Club}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PlayerClubFilter"
        component={PlayerClubFilter}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Recruiters"
        component={Recruiters}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SendMessage"
        component={SendMessage}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProposalDetails"
        component={ProposalDetails}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Filter"
        component={Filter}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProfileScoccerPlayer"
        component={ProfileScoccerPlayer}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Proposals"
        component={Proposals}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="ProposalsDetails"
        component={ProposalsDetails}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="TransferPrice"
        component={TransferPrice}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="PlayerProfile"
        component={PlayerProfile}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Messages"
        component={Messages}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Chat1"
        component={Chat1}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="VideoCall"
        component={VideoCall}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="VideoCall1"
        component={VideoCall1}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="EditGeneralinfo"
        component={EditGeneralinfo}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="EditCarrer"
        component={EditCarrer}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="EditMedicalHistory"
        component={EditMedicalHistory}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="EditSkills"
        component={EditSkills}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SubscriptionHistory"
        component={SubscriptionHistory}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="ClubDetail"
        component={ClubDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SendProposal"
        component={SendProposal}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SendProposalSucess"
        component={SendProposalSucess}
        options={{headerShown: false, gestureEnabled: false}}
      />

      <Stack.Screen
        name="ProposalBy_TeamClub"
        component={ProposalBy_TeamClub}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Proposal_By_Me"
        component={Proposal_By_Me}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Add_News_Videos"
        component={Add_News_Videos}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="NotificationPlayer"
        component={NotificationPlayer}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PlayerOpenToNegotiate"
        component={PlayerOpenToNegotiate}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AskMoreInformation"
        component={AskMoreInformation}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProposalRejectByPlayer"
        component={ProposalRejectByPlayer}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="P_submit_details"
        component={P_submit_details}
        options={{headerShown: false}}
      />

      {/* team/Club */}
      <Stack.Screen
        name="TeamHome"
        component={TeamHome}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="T_ViewAllRecentProposal"
        component={T_ViewAllRecentProposal}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="TeamRecruiters"
        component={TeamRecruiters}
        options={{headerShown: false, gestureEnabled: false}}
      />

      <Stack.Screen
        name="T_SendMsg"
        component={T_SendMsg}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_clubs"
        component={T_clubs}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="T_ClubDetails"
        component={T_ClubDetails}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_ClubProfileDetail"
        component={T_ClubProfileDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_CounterOffer"
        component={T_CounterOffer}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_Players"
        component={T_Players}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="T_SavedPlayers"
        component={T_SavedPlayers}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_PlayersDeatil"
        component={T_PlayersDeatil}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_PlayersDeatilCopy"
        component={T_PlayersDeatilCopy}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="T_proposals"
        component={T_proposals}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="T_ProposalsDetail"
        component={T_ProposalsDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="ProposalByPlayer_throughRecruiter"
        component={ProposalByPlayer_throughRecruiter}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_SubmitQue"
        component={T_SubmitQue}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_ProposalDetailPlayer"
        component={T_ProposalDetailPlayer}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_ProposalByClubsDetails"
        component={T_ProposalByClubsDetails}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="T_VideoCall"
        component={T_VideoCall}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="T_ScheduledMeetDetails"
        component={T_ScheduledMeetDetails}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_ProposalByMeDetail"
        component={T_ProposalByMeDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_VideoCall1"
        component={T_VideoCall1}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="T_ScheduleMeetDetails1"
        component={T_ScheduleMeetDetails1}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_ProposalByRecruitersDetail"
        component={T_ProposalByRecruitersDetail}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="T_ScheduleMeetDetailRecruiters"
        component={T_ScheduleMeetDetailRecruiters}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_VideoCall2"
        component={T_VideoCall2}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="T_Profile"
        component={T_Profile}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_Settings"
        component={T_Settings}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_MarkAsOpenProfileForm"
        component={T_MarkAsOpenProfileForm}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_ProposalByClubRequestsDetail"
        component={T_ProposalByClubRequestsDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AddJobs"
        component={AddJobs}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_proposalDetailsByPlayer"
        component={T_proposalDetailsByPlayer}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_PaymentHistory"
        component={T_PaymentHistory}
        options={{headerShown: false}}
      />

      {/* Recruiter */}
      <Stack.Screen
        name="R_SignupDetails"
        component={R_SignupDetails}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="SelectedCandiddate"
        component={SelectedCandiddate}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="R_Home"
        component={R_Home}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="R_playersDetail"
        component={R_playersDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="R_ClubsDetails"
        component={R_ClubsDetails}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="R_MyProject"
        component={R_MyProject}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="R_MyProject_ClubDetail"
        component={R_MyProject_ClubDetail}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="R_Profile"
        component={R_Profile}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="R_Edit_Profile"
        component={R_Edit_Profile}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="R_Saved"
        component={R_Saved}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="R_MyEarnings"
        component={R_MyEarnings}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="R_Messages"
        component={R_Messages}
        options={{headerShown: false, gestureEnabled: false}}
      />
      <Stack.Screen
        name="R_Create_New_Project"
        component={R_Create_New_Project}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="R_Search_Candidate"
        component={R_Search_Candidate}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="R_filter"
        component={R_filter}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="R_AcceptedPlayersList"
        component={R_AcceptedPlayersList}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Location"
        component={Location}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="R_FilterHome"
        component={R_FilterHome}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HomeFilterApply"
        component={HomeFilterApply}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Video_play"
        component={Video_play}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="FavoriteRecruiters"
        component={FavoriteRecruiters}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="T_recruiterFilter"
        component={T_recruiterFilter}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="R_send_proposal"
        component={R_send_proposal}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="R_ProjectDetails"
        component={R_ProjectDetails}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Add_card"
        component={Add_card}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Payment_savecard"
        component={Payment_savecard}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="Your_card"
        component={Your_card}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="AddBankAccount"
        component={AddBankAccount}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="EditBackAccount"
        component={EditBackAccount}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="WithrawlRequest"
        component={WithrawlRequest}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="reactnative"
        component={reactnative}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="BuySubscription"
        component={BuySubscription}
        options={{headerShown: false}}
      />

      <Stack.Screen
        name="ZegoVideoCall"
        component={ZegoVideoCall}
        options={{headerShown: false, gestureEnabled: false}}
      />

      {/* <Stack.Screen name="Search_bar" component={Search_bar} options={{ headerShown: false}} /> */}
    </Stack.Navigator>
  );
};
export default Stacknav;
