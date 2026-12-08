# Expo App

## Installation

[Android CLI](https://developer.android.com/cli)

[Android Studio](https://developer.android.google.cn/studio?hl=zh-cn)

```powershell
# Install chocolatey
powershell -c "irm https://community.chocolatey.org/install.ps1|iex"

# Install JDK
choco install -y microsoft-openjdk17

# Install Android CLI
winget install --id Google.AndroidCLI

# Add Env ANDROID_HOME %USERPROFILE%\android_sdk
# Add Path %ANDROID_HOME%\platform-tools
# Add Path %ANDROID_HOME%\emulator

# Install Android SDK packages
android sdk install platform-tools build-tools/37.0.0

# Install Emulator and Android 36
android sdk install emulator platforms/android-37 system-images/android-37/google_apis/x86_64

# Create and start Emulator
avdmanager create avd -n iphone -k "system-images;android-36;google_apis;x86_64" -d "pixel"
emulator -avd iphone -gpu host
```

## Build

[Expo Documentation](https://docs.expo.dev/guides/local-app-production/)

```bash
# Generate database migrate sql files
drizzle-kit generate

# Generate native dir by Expo prebuild
expo prebuild
cd ./android

# For .aab
./gradlew app:bundleRelease

# For .apk
./gradlew app:assembleRelease
```

## Sign

```bash
# Prepare keystore
keytool -genkey -v -keystore my-upload-key.keystore -alias my-key-alias -keyalg RSA -keysize 2048 -validity 10000
```

Open android/gradle.properties file and add the following gradle variables at the end of the file. Replace the ***** with the correct keystore and key password that you provided in the previous step.

These variables contain information about your upload key:

```properties
# Path to the "keystore" file
MYAPP_UPLOAD_STORE_FILE=my-upload-key.keystore
# Replace with value of the `keystore.keyAlias` field in the credentials.json file
MYAPP_UPLOAD_KEY_ALIAS=my-key-alias
# Replace with value of the `keystore.password` field in the credentials.json file
MYAPP_UPLOAD_STORE_PASSWORD=*****
# Replace with value of the `keystore.keyPassword` field in the credentials.json file
MYAPP_UPLOAD_KEY_PASSWORD=*****

```

Open android/app/build.gradle file and Add android.signingConfigs.release to android.signingConfigs modify `signingConfig signingConfigs.debug` to `signingConfig signingConfigs.release` in android.buildTypes.release

```groovy
android {
    signingConfigs {
        // Add This
        release {
            if (project.hasProperty('MYAPP_UPLOAD_STORE_FILE')) {
                storeFile file(MYAPP_UPLOAD_STORE_FILE)
                storePassword MYAPP_UPLOAD_STORE_PASSWORD
                keyAlias MYAPP_UPLOAD_KEY_ALIAS
                keyPassword MYAPP_UPLOAD_KEY_PASSWORD
            }
        }
    }
    buildTypes {
        release {
            // Remove debug
            // signingConfig signingConfigs.debug
            // Add release
            signingConfig signingConfigs.release
        }
    }
}
```
