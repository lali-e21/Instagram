// import React, { useState, useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   TouchableOpacity,
//   StyleSheet,
//   SafeAreaView,
//   Alert,
//   Platform,
// } from 'react-native';
// import { Camera, CameraType, FlashMode, useCameraPermissions } from 'expo-camera';
// import { Ionicons } from '@expo/vector-icons';
// import { router } from 'expo-router';

// export default function CameraScreen() {
//   const [cameraType, setCameraType] = useState<CameraType>(CameraType.back);
//   const [flashMode, setFlashMode] = useState<FlashMode>(FlashMode.off);
//   const [permission, requestPermission] = useCameraPermissions();
//   const cameraRef = useRef<Camera | null>(null);

//   // Request permissions on mount
//   useEffect(() => {
//     if (!permission) {
//       requestPermission();
//     }
//   }, [permission]);

//   if (!permission) {
//     return (
//       <View style={styles.container}>
//         <Text style={{ color: '#fff' }}>Requesting camera permissions...</Text>
//       </View>
//     );
//   }

//   if (!permission.granted) {
//     return (
//       <SafeAreaView style={styles.container}>
//         <Text style={styles.permissionText}>
//           Camera access is required to take photos.
//         </Text>
//         <TouchableOpacity style={styles.permissionButton} onPress={requestPermission}>
//           <Text style={styles.permissionButtonText}>Grant Permission</Text>
//         </TouchableOpacity>
//       </SafeAreaView>
//     );
//   }

//   if (Platform.OS === 'web') {
//     return (
//       <View style={styles.container}>
//         <Text style={{ color: '#fff', textAlign: 'center', marginTop: 50 }}>
//           Camera is not supported on Web.
//         </Text>
//       </View>
//     );
//   }

//   const toggleCameraType = () => {
//     setCameraType(prev =>
//       prev === CameraType.back ? CameraType.front : CameraType.back
//     );
//   };

//   const toggleFlash = () => {
//     setFlashMode(prev =>
//       prev === FlashMode.off
//         ? FlashMode.on
//         : prev === FlashMode.on
//         ? FlashMode.auto
//         : FlashMode.off
//     );
//   };

//   const takePicture = async () => {
//     if (cameraRef.current) {
//       try {
//         const photo = await cameraRef.current.takePictureAsync();
//         console.log('Photo taken:', photo);
//         Alert.alert('Photo taken!', 'Photo saved successfully');
//       } catch (error) {
//         console.error('Error taking picture:', error);
//         Alert.alert('Error', 'Failed to take picture');
//       }
//     }
//   };

//   const handleClose = () => router.back();

//   return (
//     <View style={styles.container}>
//       <Camera ref={cameraRef} style={styles.camera} type={cameraType} flashMode={flashMode}>
//         {/* Header */}
//         <SafeAreaView style={styles.header}>
//           <TouchableOpacity onPress={handleClose} style={styles.headerButton}>
//             <Ionicons name="close" size={28} color="#fff" />
//           </TouchableOpacity>
//           <TouchableOpacity onPress={toggleFlash} style={styles.headerButton}>
//             <Ionicons
//               name={
//                 flashMode === FlashMode.off
//                   ? 'flash-off'
//                   : flashMode === FlashMode.on
//                   ? 'flash'
//                   : 'flash-auto'
//               }
//               size={28}
//               color="#fff"
//             />
//           </TouchableOpacity>
//         </SafeAreaView>

//         {/* Footer Controls */}
//         <View style={styles.controls}>
//           <TouchableOpacity onPress={toggleCameraType} style={styles.controlButton}>
//             <Ionicons name="camera-reverse" size={36} color="#fff" />
//           </TouchableOpacity>

//           <TouchableOpacity onPress={takePicture} style={styles.captureButton}>
//             <View style={styles.captureButtonInner} />
//           </TouchableOpacity>

//           <View style={styles.controlButton} />
//         </View>
//       </Camera>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: '#000' },
//   camera: { flex: 1 },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingTop: 16,
//   },
//   headerButton: { padding: 8 },
//   controls: {
//     position: 'absolute',
//     bottom: 40,
//     left: 0,
//     right: 0,
//     flexDirection: 'row',
//     justifyContent: 'space-around',
//     alignItems: 'center',
//     paddingHorizontal: 32,
//   },
//   controlButton: {
//     width: 60,
//     height: 60,
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   captureButton: {
//     width: 80,
//     height: 80,
//     borderRadius: 40,
//     borderWidth: 4,
//     borderColor: '#fff',
//     justifyContent: 'center',
//     alignItems: 'center',
//     backgroundColor: '#fff',
//   },
//   captureButtonInner: {
//     width: 64,
//     height: 64,
//     borderRadius: 32,
//     backgroundColor: '#fff',
//   },
//   permissionText: {
//     color: '#fff',
//     textAlign: 'center',
//     marginTop: 50,
//     fontSize: 16,
//   },
//   permissionButton: {
//     backgroundColor: '#0095f6',
//     paddingHorizontal: 32,
//     paddingVertical: 12,
//     borderRadius: 8,
//     marginTop: 20,
//   },
//   permissionButtonText: {
//     color: '#fff',
//     fontSize: 16,
//     fontWeight: '600',
//   },
// });
