import { Ionicons } from '@expo/vector-icons';
import React, { useState, useEffect } from 'react';
import {
    Dimensions,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
    StatusBar,
} from 'react-native';
import Animated, { FadeIn, FadeInUp, useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { useLanguage } from '../../contexts/LanguageContext';
import { colors } from '../../theme/colors';
import { LinearGradient } from 'expo-linear-gradient';

const { width, height } = Dimensions.get('window');

interface WelcomeScreenProps {
  navigation: any;
}

export default function WelcomeScreen({ navigation }: WelcomeScreenProps) {
  const { language, setLanguage, t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);

  const features = [
    {
      icon: 'calendar-outline' as const,
      title: t('welcome.sessionManagement'),
      description: t('welcome.sessionManagementDesc'),
    },
    {
      icon: 'people-outline' as const,
      title: t('welcome.clientTracking'),
      description: t('welcome.clientTrackingDesc'),
    },
    {
      icon: 'trending-up-outline' as const,
      title: t('welcome.analytics'),
      description: t('welcome.analyticsDesc'),
    },
    {
      icon: 'card-outline' as const,
      title: t('welcome.paymentTracking'),
      description: t('welcome.paymentTrackingDesc'),
    },
  ];

  // Background animation
  const bgScale = useSharedValue(1);
  
  useEffect(() => {
    bgScale.value = withRepeat(
        withTiming(1.2, { duration: 10000, easing: Easing.linear }),
        -1,
        true
    );
  }, []);

  const animatedBgStyle = useAnimatedStyle(() => ({
    transform: [{ scale: bgScale.value }],
  }));

  return (
    <View style={styles.container}>
        <StatusBar barStyle="light-content" />
        
        {/* Animated Background */}
        <View style={styles.bgContainer}>
            <Animated.View style={[styles.bgImageContainer, animatedBgStyle]}>
                {/* You can replace this with a real image if available */}
                 <LinearGradient
                    colors={['#111', '#222']}
                    style={styles.bgGradientBase}
                />
                 <View style={styles.meshGradient1} />
                 <View style={styles.meshGradient2} />
            </Animated.View>
            {/* Dark Overlay */}
            <View style={styles.overlay} />
        </View>

      <View style={styles.contentContainer}>
        {/* Language Toggle */}
        <Animated.View entering={FadeIn.delay(200)} style={styles.topBar}>
            <View style={styles.logoSmall}>
                <Image 
                    source={require('../../../assets/images/icon.png')} 
                    style={{ width: 30, height: 30, borderRadius: 8 }}
                />
                <Text style={styles.appNameSmall}>FitnessGuru</Text>
            </View>
            <View style={styles.languageToggle}>
            <TouchableOpacity
                style={[styles.langButton, language === 'en' && styles.langButtonActive]}
                onPress={() => setLanguage('en')}
            >
                <Text style={[styles.langButtonText, language === 'en' && styles.langButtonTextActive]}>
                EN
                </Text>
            </TouchableOpacity>
            <TouchableOpacity
                style={[styles.langButton, language === 'pl' && styles.langButtonActive]}
                onPress={() => setLanguage('pl')}
            >
                <Text style={[styles.langButtonText, language === 'pl' && styles.langButtonTextActive]}>
                PL
                </Text>
            </TouchableOpacity>
            </View>
        </Animated.View>

        {/* Main Content */}
        <View style={styles.centerContent}>
            <Animated.Text entering={FadeInUp.delay(400).springify()} style={styles.heroTitle}>
                {t('welcome.title')}
            </Animated.Text>
            <Animated.Text entering={FadeInUp.delay(500).springify()} style={styles.heroSubtitle}>
                {t('welcome.subtitle')}
            </Animated.Text>

            {/* Feature Slider / Grid */}
            <Animated.View entering={FadeInUp.delay(600)} style={styles.featuresContainer}>
                <ScrollView 
                    horizontal 
                    pagingEnabled 
                    showsHorizontalScrollIndicator={false}
                    onScroll={(e) => {
                        const slide = Math.round(e.nativeEvent.contentOffset.x / width);
                        setActiveSlide(slide);
                    }}
                    scrollEventThrottle={16}
                    style={styles.sliderScroll}
                >
                    {features.map((feature, index) => (
                        <View key={index} style={styles.slide}>
                            <View style={styles.featureIconBox}>
                                <Ionicons name={feature.icon} size={32} color={colors.primary} />
                            </View>
                            <Text style={styles.slideTitle}>{feature.title}</Text>
                            <Text style={styles.slideDesc}>{feature.description}</Text>
                        </View>
                    ))}
                </ScrollView>
                
                {/* Pagination Dots */}
                <View style={styles.pagination}>
                    {features.map((_, index) => (
                        <View 
                            key={index} 
                            style={[
                                styles.dot, 
                                activeSlide === index && styles.activeDot
                            ]} 
                        />
                    ))}
                </View>
            </Animated.View>
        </View>

        {/* Bottom Action */}
        <Animated.View entering={FadeInUp.delay(800)} style={styles.bottomContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate('Login')}
            activeOpacity={0.9}
          >
            <LinearGradient
                colors={[colors.primary, '#00CC77']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.buttonGradient}
            >
                <Text style={styles.buttonText}>{t('welcome.getStarted')}</Text>
                <Ionicons name="arrow-forward" size={20} color={colors.background} />
            </LinearGradient>
          </TouchableOpacity>
          
          <Text style={styles.footerText}>{t('welcome.footer')}</Text>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  bgContainer: {
      ...StyleSheet.absoluteFillObject,
      overflow: 'hidden',
  },
  bgImageContainer: {
      flex: 1,
  },
  bgGradientBase: {
      flex: 1,
  },
  meshGradient1: {
      position: 'absolute',
      top: -100,
      right: -100,
      width: 600,
      height: 600,
      borderRadius: 300,
      backgroundColor: colors.primary,
      opacity: 0.15,
  },
  meshGradient2: {
      position: 'absolute',
      bottom: -100,
      left: -100,
      width: 500,
      height: 500,
      borderRadius: 250,
      backgroundColor: '#4ECDC4',
      opacity: 0.1,
  },
  overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: 'rgba(0,0,0,0.6)',
  },
  contentContainer: {
      flex: 1,
      justifyContent: 'space-between',
      paddingBottom: 40,
      paddingTop: 60,
  },
  topBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 24,
  },
  logoSmall: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 8,
  },
  appNameSmall: {
      fontSize: 18,
      fontWeight: 'bold',
      color: '#FFF',
      letterSpacing: 0.5,
  },
  languageToggle: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 20,
    padding: 4,
  },
  langButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  langButtonActive: {
    backgroundColor: colors.primary,
  },
  langButtonText: {
    fontSize: 12,
    fontFamily: 'Poppins-SemiBold',
    color: 'rgba(255,255,255,0.6)',
  },
  langButtonTextActive: {
    color: '#000',
  },
  centerContent: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: '800',
    color: '#FFF',
    textAlign: 'center',
    letterSpacing: -1,
    marginBottom: 16,
    textShadowColor: 'rgba(0,0,0,0.5)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 10,
  },
  heroSubtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    textAlign: 'center',
    maxWidth: '80%',
    lineHeight: 26,
    marginBottom: 40,
  },
  featuresContainer: {
      height: 220,
      width: width,
  },
  sliderScroll: {
      flex: 1,
  },
  slide: {
      width: width,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 40,
  },
  featureIconBox: {
      width: 64,
      height: 64,
      borderRadius: 20,
      backgroundColor: 'rgba(255,255,255,0.1)',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 16,
      borderWidth: 1,
      borderColor: 'rgba(255,255,255,0.2)',
  },
  slideTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#FFF',
      marginBottom: 8,
  },
  slideDesc: {
      fontSize: 14,
      color: 'rgba(255,255,255,0.6)',
      textAlign: 'center',
      lineHeight: 22,
  },
  pagination: {
      flexDirection: 'row',
      justifyContent: 'center',
      gap: 8,
      marginTop: 16,
  },
  dot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      backgroundColor: 'rgba(255,255,255,0.2)',
  },
  activeDot: {
      width: 24,
      backgroundColor: colors.primary,
  },
  bottomContainer: {
      paddingHorizontal: 24,
      gap: 16,
  },
  button: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 10,
  },
  buttonGradient: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 18,
      gap: 8,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: 'Poppins-Bold',
    color: colors.background,
  },
  footerText: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
    textAlign: 'center',
  },
});
