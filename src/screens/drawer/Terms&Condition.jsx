import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import React from 'react';
import {COLORS, FONTS, SIZES} from '../../theme/theme';
import IMAGES from '../../assets/images/images';

const TermsCondition = () => {
  return (
    <ScrollView contentContainerStyle={styles.parentContainer}>
      <View style={styles.subContainer}>
        <Text style={styles.descText}>Welcome to shillsprofessionals!</Text>
        <Text style={styles.descText}>
          These terms and conditions outline the rules and regulations for the
          use of shillsprofessionals’s app
        </Text>
        <Text style={styles.descText}>
          By accessing this app we assume you accept these terms and
          conditions. Do not continue to use shillsprofessionals if you do
          not agree to take all of the terms and conditions stated on this page.
        </Text>
        <Text style={styles.descText}>
          The following terminology applies to these Terms and Conditions,
          Privacy Statement and Disclaimer Notice and all Agreements: “Client”,
          “You” and “Your” refers to you, the person log on this app and
          compliant to the Company’s terms and conditions. “The Company”,
          “Ourselves”, “We”, “Our” and “Us”, refers to our Company. “Party”,
          “Parties”, or “Us”, refers to both the Client and ourselves. All terms
          refer to the offer, acceptance and consideration of payment necessary
          to undertake the process of our assistance to the Client in the most
          appropriate manner for the express purpose of meeting the Client’s
          needs in respect of provision of the Company’s stated services, in
          accordance with and subject to, prevailing law of Netherlands. Any use
          of the above terminology or other words in the singular, plural,
          capitalization and/or he/she or they, are taken as interchangeable and
          therefore as referring to same.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Cookies</Text>
        <Text style={styles.descText}>
          We employ the use of cookies. By accessing shillsprofessionals app,
          you agreed to use cookies in agreement with the shillsprofessionals’s
          Privacy Policy. Most interactive websites use cookies to let us
          retrieve the user’s details for each visit. Cookies are used by our
          app to enable the functionality of certain areas to make it easier
          for people visiting our app. Some of our affiliate/advertising
          partners may also use cookies.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>License</Text>
        <Text style={styles.descText}>
          Unless otherwise stated, shillsprofessionals and/or its licensors own
          the intellectual property rights for all material on
          shillsprofessionals. All intellectual property rights are
          reserved. You may access this from shillsprofessionals for your
          own personal use subjected to restrictions set in these terms and
          conditions.
        </Text>
        <Text style={styles.descText}>You must not:</Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}>
            • Republish material from shillsprofessionals
          </Text>
          <Text style={styles.listItem}>
            • Sell, rent or sub-license material from shillsprofessionals
          </Text>
          <Text style={styles.listItem}>
            • Reproduce, duplicate or copy material from shillsprofessionals
          </Text>
          <Text style={styles.listItem}>
            • Redistribute content from shillsprofessionals
          </Text>
        </View>
        <Text style={styles.descText}>
          This Agreement shall begin on the date hereof. Our Terms and
          Conditions were created with the help of the Free Terms and Conditions
          Generator.
        </Text>
        <Text style={styles.descText}>
          Parts of this app offer an opportunity for users to post and
          exchange opinions and information in certain areas of the app.
          shillsprofessionals does not filter, edit, publish or review Comments
          prior to their presence on the app. Comments do not reflect the
          views and opinions of shillsprofessionals,its agents and/or
          affiliates. Comments reflect the views and opinions of the person who
          post their views and opinions. To the extent permitted by applicable
          laws, shillsprofessionals shall not be liable for the Comments or for
          any liability, damages or expenses caused and/or suffered as a result
          of any use of and/or posting of and/or appearance of the Comments on
          this app.
        </Text>
        <Text style={styles.descText}>
          Shillsprofessionals reserves the right to monitor all Comments and to
          remove any Comments which can be considered inappropriate, offensive
          or causes breach of these Terms and Conditions.
        </Text>
        <Text style={styles.descText}>You warrant and represent that:</Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}>
            • You are entitled to post the Comments on our app and have all
            necessary licenses and consents to do so;
          </Text>
          <Text style={styles.listItem}>
            • The Comments do not invade any intellectual property right,
            including without limitation copyright, patent or trademark of any
            third party;
          </Text>
          <Text style={styles.listItem}>
            • The Comments do not contain any defamatory, libelous, offensive,
            indecent or otherwise unlawful material which is an invasion of
            privacy
          </Text>
          <Text style={styles.listItem}>
            • The Comments will not be used to solicit or promote business or
            custom or present commercial activities or unlawful activity.
          </Text>
        </View>
        <Text style={styles.descText}>
          You hereby grant shillsprofessionals a non-exclusive license to use,
          reproduce, edit and authorize others to use, reproduce and edit any of
          your Comments in any and all forms, formats or media.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Hyperlinking to our Content</Text>
        <Text style={styles.descText}>
          The following organizations may link to our Website without prior
          written approval:
        </Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}>• Government agencies;</Text>
          <Text style={styles.listItem}>• Search engines;</Text>
          <Text style={styles.listItem}>• News organizations;</Text>
          <Text style={styles.listItem}>
            • Online directory distributors may link to our Website in the same
            manner as they hyperlink to the Websites of other listed businesses;
            and
          </Text>
          <Text style={styles.listItem}>
            • System wide Accredited Businesses except soliciting non-profit
            organizations, charity shopping malls, and charity fundraising
            groups which may not hyperlink to our Web site.
          </Text>
        </View>
        <Text style={styles.descText}>
          These organizations may link to our home page, to publications or to
          other Website information so long as the link: (a) is not in any way
          deceptive; (b) does not falsely imply sponsorship, endorsement or
          approval of the linking party and its products and/or services; and
          (c) fits within the context of the linking party’s site.
        </Text>
        <Text style={styles.descText}>
          We may consider and approve other link requests from the following
          types of organizations:
        </Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}>
            • commonly-known consumer and/or business information sources;
          </Text>
          <Text style={styles.listItem}>• dot.com community sites;</Text>
          <Text style={styles.listItem}>
            • associations or other groups representing charities;
          </Text>
          <Text style={styles.listItem}>• online directory distributors;</Text>
          <Text style={styles.listItem}>• internet portals;</Text>
          <Text style={styles.listItem}>
            • accounting, law and consulting firms; and
          </Text>
          <Text style={styles.listItem}>
            • educational institutions and trade associations.
          </Text>
        </View>
        <Text style={styles.descText}>
          We will approve link requests from these organizations if we decide
          that: (a) the link would not make us look unfavorably to ourselves or
          to our accredited businesses; (b) the organization does not have any
          negative records with us; (c) the benefit to us from the visibility of
          the hyperlink compensates the absence of shillsprofessionals; and (d)
          the link is in the context of general resource information.
        </Text>
        <Text style={styles.descText}>
          These organizations may link to our home page so long as the link: (a)
          is not in any way deceptive; (b) does not falsely imply sponsorship,
          endorsement or approval of the linking party and its products or
          services; and (c) fits within the context of the linking party’s site.
        </Text>
        <Text style={styles.descText}>
          If you are one of the organizations listed in paragraph 2 above and
          are interested in linking to our app, you must inform us by
          sending an e-mail to shillsprofessionals. Please include your name,
          your organization name, contact information as well as the URL of your
          site, a list of any URLs from which you intend to link to our Website,
          and a list of the URLs on our site to which you would like to link.
          Wait 2-3 weeks for a response
        </Text>
        <Text style={styles.descText}>
          Approved organizations may hyperlink to our Website as follows:
        </Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}>
            • By use of our corporate name; or
          </Text>
          <Text style={styles.listItem}>
            • By use of the uniform resource locator being linked to; or
          </Text>
          <Text style={styles.listItem}>
            • By use of any other description of our Website being linked to
            that makes sense within the context and format of content on the
            linking party’s site.
          </Text>
        </View>
        <Text style={styles.descText}>
          No use of shillsprofessionals’s logo or other artwork will be allowed
          for linking absent a trademark license agreement.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>iFrames</Text>
        <Text style={styles.descText}>
          Without prior approval and written permission, you may not create
          frames around our Webpages that alter in any way the visual
          presentation or appearance of our Website.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Content Liability</Text>
        <Text style={styles.descText}>
          We shall not be hold responsible for any content that appears on your
          Website. You agree to protect and defend us against all claims that is
          rising on your Website. No link(s) should appear on any Website that
          may be interpreted as libelous, obscene or criminal, or which
          infringes, otherwise violates, or advocates the infringement or other
          violation of, any third party rights.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Your Privacy</Text>
        <Text style={styles.descText}>Please read Privacy Policy</Text>
        <Text style={styles.descText}>Reservation of Rights</Text>
        <Text style={styles.descText}>
          We reserve the right to request that you remove all links or any
          particular link to our Website. You approve to immediately remove all
          links to our Website upon request. We also reserve the right to amen
          these terms and conditions and it’s linking policy at any time. By
          continuously linking to our Website, you agree to be bound to and
          follow these linking terms and conditions.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Removal of links from our app</Text>
        <Text style={styles.descText}>
          If you find any link on our Website that is offensive for any reason,
          you are free to contact and inform us any moment. We will consider
          requests to remove links but we are not obligated to or so or to
          respond to you directly.
        </Text>
        <Text style={styles.descText}>
          We do not ensure that the information on this app is correct, we
          do not warrant its completeness or accuracy; nor do we promise to
          ensure that the app remains available or that the material on the
          app is kept up to date.
        </Text>
      </View>
      <View style={styles.subContainer}>
        <Text style={styles.titleText}>Disclaimer</Text>
        <Text style={styles.descText}>
          To the maximum extent permitted by applicable law, we exclude all
          representations, warranties and conditions relating to our app and
          the use of this app. Nothing in this disclaimer will:
        </Text>
        <View style={styles.listContainer}>
          <Text style={styles.listItem}>
            • limit or exclude our or your liability for death or personal
            injury;
          </Text>
          <Text style={styles.listItem}>
            • limit or exclude our or your liability for fraud or fraudulent
            misrepresentation;
          </Text>
          <Text style={styles.listItem}>
            • limit any of our or your liabilities in any way that is not
            permitted under applicable law; or
          </Text>
          <Text style={styles.listItem}>
            • exclude any of our or your liabilities that may not be excluded
            under applicable law.
          </Text>
        </View>
        <Text style={styles.descText}>
          The limitations and prohibitions of liability set in this Section and
          elsewhere in this disclaimer: (a) are subject to the preceding
          paragraph; and (b) govern all liabilities arising under the
          disclaimer, including liabilities arising in contract, in tort and for
          breach of statutory duty.
        </Text>
        <Text style={styles.descText}>
          As long as the app and the information and services on the app
          are provided free of charge, we will not be liable for any loss or
          damage of any nature.
        </Text>
      </View>
    </ScrollView>
  );
};

export default TermsCondition;

const styles = StyleSheet.create({
  parentContainer: {
    paddingBottom: 20,
    gap: 20,
    paddingHorizontal: SIZES.paddingX,
  },
  titleText: {
    fontFamily: FONTS.robotoMedium,
    color: COLORS.primary,
  },
  descText: {
    fontFamily: FONTS.robotoLight,
    lineHeight: 20,
  },
  subContainer: {
    gap: 10,
  },
  listContainer: {
    gap: 5,
  },
  listItem: {
    fontFamily: FONTS.robotoLight,
    marginLeft: 5,
    lineHeight: 20,
  },
});
