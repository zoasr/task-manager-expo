import { MaterialIcons } from "@expo/vector-icons";
import { Linking, Platform, StyleSheet, Text } from "react-native";

import { Collapsible } from "@/components/Collapsible";
import ParallaxScrollView from "@/components/ParallaxScrollView";
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

export default function DocumentationScreen() {
	return (
		<ParallaxScrollView
			headerBackgroundColor={{ light: "#D0D0D0", dark: "#353636" }}
			headerImage={
				<MaterialIcons
					name="description"
					size={310}
					color="#808080"
					style={styles.headerImage}
				/>
			}
		>
			<ThemedView style={styles.titleContainer}>
				<ThemedText type="title">Task Manager</ThemedText>
				<ThemedText style={styles.subtitle}>
					Documentation & Guide
				</ThemedText>
			</ThemedView>

			<Collapsible title="Features">
				<ThemedView style={styles.featureItem}>
					<MaterialIcons
						name="add-task"
						size={20}
						color="#4CAF50"
						style={styles.icon}
					/>
					<ThemedText style={styles.featureText}>
						Add new tasks with descriptions
					</ThemedText>
				</ThemedView>
				<ThemedView style={styles.featureItem}>
					<MaterialIcons
						name="check-box"
						size={20}
						color="#2196F3"
						style={styles.icon}
					/>
					<ThemedText style={styles.featureText}>
						Mark tasks as complete/incomplete
					</ThemedText>
				</ThemedView>
				<ThemedView style={styles.featureItem}>
					<MaterialIcons
						name="delete"
						size={20}
						color="#F44336"
						style={styles.icon}
					/>
					<ThemedText style={styles.featureText}>
						Delete tasks you no longer need
					</ThemedText>
				</ThemedView>
				<ThemedView style={styles.featureItem}>
					<MaterialIcons
						name="view-list"
						size={20}
						color="#9C27B0"
						style={styles.icon}
					/>
					<ThemedText style={styles.featureText}>
						View all tasks in a clean, organized list
					</ThemedText>
				</ThemedView>
			</Collapsible>

			<Collapsible title="Tech Stack">
				<ThemedView style={styles.techItem}>
					<ThemedText type="defaultSemiBold">• Expo</ThemedText>
					<ThemedText>
						{" "}
						- Cross-platform React Native framework
					</ThemedText>
				</ThemedView>
				<ThemedView style={styles.techItem}>
					<ThemedText type="defaultSemiBold">
						• Drizzle ORM
					</ThemedText>
					<ThemedText> - TypeScript ORM for SQLite</ThemedText>
				</ThemedView>
				<ThemedView style={styles.techItem}>
					<ThemedText type="defaultSemiBold">• NativeWind</ThemedText>
					<ThemedText>
						{" "}
						- Utility-first CSS framework for React Native
					</ThemedText>
				</ThemedView>
				<ThemedView style={styles.techItem}>
					<ThemedText type="defaultSemiBold">• TypeScript</ThemedText>
					<ThemedText> - Type-safe JavaScript</ThemedText>
				</ThemedView>
			</Collapsible>

			<Collapsible title="Usage Guide">
				<ThemedText type="subtitle" style={styles.sectionTitle}>
					Adding a Task
				</ThemedText>
				<ThemedView style={styles.step}>
					<ThemedText>
						1. Type your task in the input field
					</ThemedText>
					<ThemedText>
						2. Press the "Add" button or hit Enter
					</ThemedText>
				</ThemedView>

				<ThemedText type="subtitle" style={styles.sectionTitle}>
					Completing a Task
				</ThemedText>
				<ThemedView style={styles.step}>
					<ThemedText>
						• Tap on any task to mark it as complete/incomplete
					</ThemedText>
					<ThemedText>
						• Completed tasks appear with a green checkmark and are
						visually dimmed
					</ThemedText>
				</ThemedView>

				<ThemedText type="subtitle" style={styles.sectionTitle}>
					Deleting a Task
				</ThemedText>
				<ThemedView style={styles.step}>
					<ThemedText>
						• Tap the "Delete" button on any task to remove it
					</ThemedText>
				</ThemedView>
			</Collapsible>

			<Collapsible title="Project Structure">
				<ThemedText type="defaultSemiBold">
					app/(tabs)/index.tsx
				</ThemedText>
				<ThemedText>
					{" "}
					- Main task management screen with all functionality
				</ThemedText>

				<ThemedText type="defaultSemiBold" style={styles.codeFile}>
					db/schema.ts
				</ThemedText>
				<ThemedText> - Database schema and types for tasks</ThemedText>

				<ThemedText type="defaultSemiBold" style={styles.codeFile}>
					app/_layout.tsx
				</ThemedText>
				<ThemedText>
					{" "}
					- Root layout with database initialization
				</ThemedText>
			</Collapsible>

			<Collapsible title="Getting Started">
				<ThemedText>1. Install dependencies:</ThemedText>

				<ThemedView
					darkColor="black"
					lightColor="white"
					style={styles.codeBlock}
				>
					<ThemedText style={styles.codeText}>
						pnpm install
					</ThemedText>
				</ThemedView>

				<ThemedText>2. Start the development server:</ThemedText>
				<ThemedView
					darkColor="black"
					lightColor="white"
					style={styles.codeBlock}
				>
					<ThemedText style={styles.codeText}>pnpm start</ThemedText>
				</ThemedView>
				<ThemedText>
					this will give you a QR code in the teminal, scan it with
					<Text
						onPress={() => Linking.openURL("https://expo.dev/go")}
						className="underline text-blue-500 p-2"
					>
						Expo Go
					</Text>
				</ThemedText>

				<ThemedText>3. Run on your platform:</ThemedText>
				<ThemedView
					style={styles.codeBlock}
					darkColor="black"
					lightColor="white"
				>
					<ThemedText style={styles.codeText}>
						pnpm ios # For iOS
					</ThemedText>
					<ThemedText style={styles.codeText}>
						pnpm android # For Android
					</ThemedText>
					<ThemedText style={styles.codeText}>
						pnpm web # For Web (broken due to sqlite)
					</ThemedText>
				</ThemedView>
			</Collapsible>
		</ParallaxScrollView>
	);
}

const styles = StyleSheet.create({
	headerImage: {
		bottom: -90,
		left: -35,
		position: "absolute",
	},
	titleContainer: {
		marginBottom: 16,
	},
	subtitle: {
		opacity: 0.8,
		marginTop: 4,
	},
	featureItem: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 8,
	},
	icon: {
		marginRight: 8,
	},
	featureText: {
		flex: 1,
	},
	techItem: {
		flexDirection: "row",
		marginBottom: 8,
		flexWrap: "wrap",
	},
	sectionTitle: {
		marginTop: 8,
		marginBottom: 4,
	},
	step: {
		marginLeft: 16,
		marginBottom: 8,
	},
	codeFile: {
		marginTop: 8,
		fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
	},
	codeBlock: {
		// backgroundColor: "#f5f5f5",
		padding: 12,
		borderRadius: 4,
		marginVertical: 8,
	},
	codeText: {
		fontFamily: Platform.OS === "ios" ? "Menlo" : "monospace",
		fontSize: 14,
	},
});
