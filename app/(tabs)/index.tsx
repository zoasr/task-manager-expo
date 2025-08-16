import { db } from "@/db/db";
import { NewTask, Task, tasks as tasksSchema } from "@/db/schema";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { eq } from "drizzle-orm";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import React, { useMemo, useState } from "react";
import {
	FlatList,
	Text,
	TextInput,
	TouchableOpacity,
	View,
} from "react-native";

export default function HomeScreen() {
	return <TaskManager />;
}

function TaskManager() {
	// Subscribe to real-time task updates from the database
	const { data: tasksUnmemoized } = useLiveQuery(
		db.select().from(tasksSchema)
	);
	// Local state for the new task input
	const [text, setText] = useState("");

	// Memoize tasks to prevent unnecessary re-renders
	const tasks = useMemo(() => tasksUnmemoized || [], [tasksUnmemoized]);

	const remaining = useMemo(
		() => tasks.filter((t) => !t.completed).length,
		[tasks]
	);

	async function addTask() {
		const trimmed = text.trim();
		if (!trimmed) return;
		const newTask: NewTask = {
			description: trimmed,
			completed: false,
		};
		await db.insert(tasksSchema).values(newTask);
		setText("");
	}

	async function toggleTask(id: Task["id"]) {
		const isCompleted = tasks?.find((t) => t.id === id)?.completed;
		const result = await db
			.update(tasksSchema)
			.set({ completed: !isCompleted })
			.where(eq(tasksSchema.id, id));
		console.log(result);
	}

	async function deleteTask(id: Task["id"]) {
		await db.delete(tasksSchema).where(eq(tasksSchema.id, id));
	}

	const renderItem = ({ item }: { item: Task }) => (
		<TouchableOpacity
			onPress={() => toggleTask(item.id)}
			className={`flex flex-row items-center justify-between p-4 rounded-lg border ${
				item.completed
					? "bg-green-50 border-green-200"
					: "bg-white border-gray-200"
			}`}
			style={{
				shadowColor: "#000",
				shadowOffset: {
					width: 0,
					height: 2,
				},
				shadowOpacity: 0.15,
				shadowRadius: 3.84,
				elevation: 10,
			}}
			activeOpacity={0.7}
		>
			<View className="flex-1 pr-3 flex-row items-center gap-2 ">
				<View
					className={`w-10 h-10 rounded border mr-2 flex items-center justify-center ${
						item.completed
							? "bg-green-500 border-green-700"
							: "bg-transparent border-gray-400"
					}`}
				>
					<MaterialIcons
						name="check"
						size={20}
						color={item.completed ? "white" : "gray"}
					/>
				</View>

				<View className="flex-1">
					<Text
						className={`text-lg ${
							item.completed
								? "text-gray-400 line-through"
								: "text-gray-900"
						}`}
					>
						{item.description}
					</Text>
				</View>
			</View>
			<View className=" flex-row items-center gap-2">
				<TouchableOpacity
					onPress={() => deleteTask(item.id)}
					className="px-3 py-2 h-full rounded bg-red-500 active:bg-red-700"
					activeOpacity={0.7}
				>
					<Text className="text-white text-xs font-semibold">
						Delete
					</Text>
				</TouchableOpacity>
			</View>
		</TouchableOpacity>
	);

	return (
		<View className="flex-1 bg-gray-50">
			<View className="px-5 pt-10 pb-4 bg-white border-b border-gray-200">
				<Text className="text-2xl font-bold text-gray-900">Tasks</Text>
				<Text className="text-gray-500 mt-1">
					{remaining} remaining
				</Text>
				<View className="mt-4 flex-row items-center gap-2">
					<TextInput
						placeholder="Add a new task"
						value={text}
						onChangeText={setText}
						onSubmitEditing={addTask}
						className="flex-1 px-4 py-3 rounded-lg border border-gray-300 bg-white text-gray-900"
						returnKeyType="done"
					/>
					<TouchableOpacity
						onPress={addTask}
						disabled={!text.trim()}
						className={`px-8 py-4 rounded-lg ${
							text.trim()
								? "bg-blue-600 active:bg-blue-700"
								: "bg-blue-300"
						}`}
						activeOpacity={0.8}
					>
						<Text className="text-white font-semibold">Add</Text>
					</TouchableOpacity>
				</View>
			</View>

			<FlatList
				contentContainerStyle={{ padding: 20, gap: 12 }}
				data={tasks}
				keyExtractor={(item) => `${item.id}`}
				renderItem={renderItem}
				ListEmptyComponent={() => (
					<View className="items-center justify-center mt-24 border-2 border-gray-500 bg-black/10 p-4 rounded-md">
						<Text className="text-gray-500 text-2xl">
							No tasks yet. Add one above.
						</Text>
					</View>
				)}
			/>
		</View>
	);
}
