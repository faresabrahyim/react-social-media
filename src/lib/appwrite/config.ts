
import {
  Client,
  Account,
  Databases,
  Storage,
  Avatars,
} from "appwrite";

// Appwrite Configuration
const appwriteUrl = import.meta.env.VITE_APPWRITE_URL;
const projectId = import.meta.env.VITE_APPWRITE_PROJECT_ID;

// Validate required environment variables
if (!appwriteUrl) {
  throw new Error("Missing VITE_APPWRITE_URL in .env.local");
}

if (!projectId) {
  throw new Error("Missing VITE_APPWRITE_PROJECT_ID in .env.local");
}

// Appwrite IDs
export const appwriteConfig = {
  url: appwriteUrl,
  projectId,
  databaseId: import.meta.env.VITE_APPWRITE_DATABASE_ID,
  storageId: import.meta.env.VITE_APPWRITE_STORAGE_ID,
  userCollectionId: import.meta.env.VITE_APPWRITE_USER_COLLECTION_ID,
  postCollectionId: import.meta.env.VITE_APPWRITE_POST_COLLECTION_ID,
  savesCollectionId: import.meta.env.VITE_APPWRITE_SAVES_COLLECTION_ID,
};

// Initialize Appwrite Client
export const client = new Client()
  .setEndpoint(appwriteConfig.url)
  .setProject(appwriteConfig.projectId);

// Initialize Appwrite Services
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const avatars = new Avatars(client);
