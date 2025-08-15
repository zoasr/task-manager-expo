import { db } from "@/db/db";
import { usersTable } from "@/db/schema";
import { eq } from "drizzle-orm";
import { useLiveQuery } from "drizzle-orm/expo-sqlite";
import { Button, Text, View } from "react-native";

import Animated from "react-native-reanimated";

export default function HomeScreen() {
	const { data: users } = useLiveQuery(db.select().from(usersTable));

	return (
		<>
			{users.length === 0 && (
				<View className="flex flex-col justify-center items-center mt-40 h-4/6 bg-red-500">
					<Text className="text-2xl font-bold text-center text-white uppercase">
						No users yet
					</Text>
				</View>
			)}
			<Animated.ScrollView
				className="flex-1 py-[16px] m-12 "
				key={"animated-scroll-view"}
			>
				<View className="flex flex-col flex-1 gap-4 justify-center items-center p-4">
					{users?.map((user) => (
						<View
							key={user.id}
							className="p-8 w-full bg-green-500 rounded-md transition-colors scale-100 active:bg-red-800 active:scale-95"
						>
							<Text className="text-2xl text-center text-white uppercase">
								{user.id}
								{"\n"}
								{user.name}
								{"\n"}
								{user.email}
							</Text>
							<Button
								title="Delete Me"
								color="red"
								onPress={async () => {
									await db
										.delete(usersTable)
										.where(eq(usersTable.id, user.id))
										.returning();
								}}
								key={user.id}
							/>
						</View>
					))}
				</View>
			</Animated.ScrollView>

			<View className="w-[50%] mx-auto my-4 ">
				<Button
					title="Add User"
					color={"green"}
					onPress={async () => {
						await db.insert(usersTable).values({
							name: "John Doe",
							age: 30,
							email: "ajshdhjgsd@example.com",
						});
					}}
					key={"add-user"}
				></Button>
			</View>
		</>
	);
}
