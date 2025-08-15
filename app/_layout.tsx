import migrations from "@/drizzle/migrations";
import { useMigrations } from "drizzle-orm/expo-sqlite/migrator";

import {
	DarkTheme,
	DefaultTheme,
	ThemeProvider,
} from "@react-navigation/native";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { db } from "@/db/db";
import { usersTable } from "@/db/schema";
import { useColorScheme } from "@/hooks/useColorScheme";
import { useEffect } from "react";
import { Text, View } from "react-native";
import "./global.css";

const charset = "abcdefghijklmnopqrstuvwxyz";
const randomString = () =>
	Array.from({ length: 10 })
		.map(() => charset[Math.floor(Math.random() * charset.length)])
		.join("");

const randomUsers = Array.from({ length: 25 }).map(() => ({
	name: randomString(),
	age: Math.floor(Math.random() * 100),
	email: `${randomString()}@${randomString()}.com`,
}));
export default function RootLayout() {
	const { success, error } = useMigrations(db, migrations);
	const colorScheme = useColorScheme();
	const [loaded] = useFonts({
		SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
	});

	useEffect(() => {
		if (!success) return;
		(async () => {
			await db.delete(usersTable);
			await db.insert(usersTable).values(randomUsers);
		})();
	}, [success]);

	if (error) {
		return (
			<View>
				<Text>Migration error: {error.message}</Text>
			</View>
		);
	}
	if (!success) {
		return (
			<View>
				<Text>Migration is in progress...</Text>
			</View>
		);
	}
	if (!loaded) {
		// Async font loading only occurs in development.
		return null;
	}

	return (
		<ThemeProvider
			value={colorScheme === "dark" ? DarkTheme : DefaultTheme}
		>
			<Stack>
				<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
				<Stack.Screen name="+not-found" />
			</Stack>
			<StatusBar style="auto" />
		</ThemeProvider>
	);
}
