# Expo App

## Installation

[Android CLI](https://developer.android.com/cli)

[Android Studio](https://developer.android.google.cn/studio?hl=zh-cn)

```powershell
# Install chocolatey
Set-ExecutionPolicy Bypass -Scope Process -Force; [System.Net.ServicePointManager]::SecurityProtocol = [System.Net.ServicePointManager]::SecurityProtocol -bor 3072; iex ((New-Object System.Net.WebClient).DownloadString('https://community.chocolatey.org/install.ps1'))

# Install JDK
choco install -y microsoft-openjdk17

# Install Android CLI
winget install --id Google.AndroidCLI

# Add Env ANDROID_HOME %USERPROFILE%\android_sdk
# Add Path %ANDROID_HOME%\platform-tools
# Add Path %ANDROID_HOME%\cmdline-tools\latest\bin
# Add Path %ANDROID_HOME%\emulator

# Install Android SDK packages
android sdk install platform-tools build-tools/36.0.0 cmdline-tools/latest

# Install Emulator and Android 36
android sdk install emulator platforms/android-36 system-images/android-36/google_apis/x86_64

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

```properties
# android/gradle.properties
MYAPP_UPLOAD_STORE_FILE=my-upload-key.keystore
MYAPP_UPLOAD_KEY_ALIAS=my-key-alias
MYAPP_UPLOAD_STORE_PASSWORD=123456
MYAPP_UPLOAD_KEY_PASSWORD=123456
```

```groovy
# android/app/build.gradle
release {
    if (project.hasProperty('MYAPP_UPLOAD_STORE_FILE')) {
        storeFile file(MYAPP_UPLOAD_STORE_FILE)
        storePassword MYAPP_UPLOAD_STORE_PASSWORD
        keyAlias MYAPP_UPLOAD_KEY_ALIAS
        keyPassword MYAPP_UPLOAD_KEY_PASSWORD
    }
}

signingConfig signingConfigs.release
```
