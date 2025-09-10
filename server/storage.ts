import { type User, type InsertUser, type Message, type InsertMessage, type Image, type InsertImage } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  createMessage(message: InsertMessage): Promise<Message>;
  getMessages(): Promise<Message[]>;
  clearMessages(): Promise<void>;
  
  createImage(image: InsertImage): Promise<Image>;
  getImages(): Promise<Image[]>;
  getImageById(id: string): Promise<Image | undefined>;
  
  getUsedPicImages(): Promise<string[]>;
  addUsedPicImage(filename: string): Promise<void>;
  clearUsedPicImages(): Promise<void>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private messages: Map<string, Message>;
  private images: Map<string, Image>;
  private usedPicImages: Set<string>;

  constructor() {
    this.users = new Map();
    this.messages = new Map();
    this.images = new Map();
    this.usedPicImages = new Set();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = {
      ...insertMessage,
      id,
      timestamp: new Date(),
      metadata: insertMessage.metadata || null,
      imageUrl: insertMessage.imageUrl || null,
    };
    this.messages.set(id, message);
    return message;
  }

  async getMessages(): Promise<Message[]> {
    return Array.from(this.messages.values()).sort(
      (a, b) => a.timestamp.getTime() - b.timestamp.getTime()
    );
  }

  async clearMessages(): Promise<void> {
    this.messages.clear();
  }

  async createImage(insertImage: InsertImage): Promise<Image> {
    const id = randomUUID();
    const image: Image = {
      ...insertImage,
      id,
      uploadedAt: new Date(),
    };
    this.images.set(id, image);
    return image;
  }

  async getImages(): Promise<Image[]> {
    return Array.from(this.images.values()).sort(
      (a, b) => a.uploadedAt.getTime() - b.uploadedAt.getTime()
    );
  }

  async getImageById(id: string): Promise<Image | undefined> {
    return this.images.get(id);
  }

  async getUsedPicImages(): Promise<string[]> {
    return Array.from(this.usedPicImages);
  }

  async addUsedPicImage(filename: string): Promise<void> {
    this.usedPicImages.add(filename);
  }

  async clearUsedPicImages(): Promise<void> {
    this.usedPicImages.clear();
  }
}

export const storage = new MemStorage();
