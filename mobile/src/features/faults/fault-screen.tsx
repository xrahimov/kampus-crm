import { getLocales } from "expo-localization";
import { useEffect } from "react";
import { Pressable, StatusBar, StyleSheet, Text, useColorScheme, View } from "react-native";

import en from "@kampus/messages/en.json";
import ru from "@kampus/messages/ru.json";
import uz from "@kampus/messages/uz.json";

import { noteFault } from "@/lib/faults";

/*
 * What a person sees when a screen fails to draw (A-282), instead of an app
 * that closes: one sentence and a way on. The fault is reported as it is
 * shown.
 *
 * This screen stands in for the whole app, so it uses nothing of it: no
 * theme, no language choice, no fonts that may not have loaded. The words come
 * in the phone's own language.
 */

const WORDS = { en: en.mobile.fault, ru: ru.mobile.fault, uz: uz.mobile.fault };

function words(): (typeof WORDS)["en"] {
  try {
    for (const entry of getLocales()) {
      const language = entry.languageCode;
      if (language === "en" || language === "ru" || language === "uz") return WORDS[language];
    }
  } catch {
    // No locale information: Uzbek, as everywhere in Kampus.
  }
  return WORDS.uz;
}

export function FaultScreen({ error, retry }: { error: Error; retry: () => Promise<void> | void }) {
  const dark = useColorScheme() === "dark";
  const t = words();
  useEffect(() => {
    noteFault("render", error);
  }, [error]);

  return (
    <View
      testID="fault-screen"
      style={[styles.fill, { backgroundColor: dark ? "#0c111f" : "#f7f9fc" }]}
      accessibilityRole="alert"
    >
      {/* The app's own status bar setting went with the screen that failed: the clock stays readable. */}
      <StatusBar barStyle={dark ? "light-content" : "dark-content"} />
      <Text style={[styles.title, { color: dark ? "#eceff2" : "#171f30" }]}>{t.title}</Text>
      <Text style={[styles.text, { color: dark ? "#9ca5b5" : "#5c6472" }]}>{t.text}</Text>
      <Pressable
        testID="fault-retry"
        accessibilityRole="button"
        onPress={() => void retry()}
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: dark ? "#83a3ea" : "#2d4498", opacity: pressed ? 0.8 : 1 },
        ]}
      >
        <Text style={[styles.buttonText, { color: dark ? "#0c111f" : "#f8fafd" }]}>{t.retry}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, alignItems: "center", justifyContent: "center", padding: 32, gap: 12 },
  title: { fontSize: 22, fontWeight: "600", textAlign: "center" },
  text: { fontSize: 16, lineHeight: 23, textAlign: "center", maxWidth: 420 },
  button: {
    marginTop: 12,
    minHeight: 48,
    paddingHorizontal: 28,
    borderRadius: 14,
    justifyContent: "center",
  },
  buttonText: { fontSize: 16, fontWeight: "600" },
});
