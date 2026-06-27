import fs from 'fs';
import path from 'path';
import { list, put } from '@vercel/blob';

// Path to local file (for fallback / local development)
const LOCAL_DATA_PATH = path.join(process.cwd(), 'src/data/portfolio.json');

export interface Profile {
  name: string;
  nim: string;
  role: string;
  bio: string;
  photoUrl: string;
  tagline: string;
  academicStatus: string;
}

export interface Skill {
  id: string;
  category: string;
  items: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
}

export interface Organization {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
}

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  imageUrl: string;
  githubUrl: string;
  demoUrl: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  imageUrl: string;
}

export interface Activity {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  imageUrl: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  instagram: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  date: string;
}

export interface PortfolioData {
  profile: Profile;
  skills: Skill[];
  education: Education[];
  organizations: Organization[];
  workExperience: WorkExperience[];
  projects: Project[];
  articles: Article[];
  activities: Activity[];
  contact: ContactInfo;
  messages: ContactMessage[];
}

// Check if BLOB token exists
const hasBlobToken = () => {
  return !!process.env.BLOB_READ_WRITE_TOKEN;
};

// Get the URL of portfolio.json from Vercel Blob
async function getBlobUrl(): Promise<string | null> {
  if (!hasBlobToken()) return null;
  try {
    const { blobs } = await list();
    const portfolioBlob = blobs.find((b) => b.pathname === 'portfolio.json');
    return portfolioBlob ? portfolioBlob.url : null;
  } catch (error) {
    console.error('Error listing blobs:', error);
    return null;
  }
}

// Read local data
function readLocalData(): PortfolioData {
  try {
    if (fs.existsSync(LOCAL_DATA_PATH)) {
      const fileContent = fs.readFileSync(LOCAL_DATA_PATH, 'utf8');
      return JSON.parse(fileContent);
    }
  } catch (error) {
    console.error('Error reading local portfolio data:', error);
  }

  // Fallback default structure
  return {
    profile: { name: '', nim: '', role: '', bio: '', photoUrl: '', tagline: '', academicStatus: '' },
    skills: [],
    education: [],
    organizations: [],
    workExperience: [],
    projects: [],
    articles: [],
    activities: [],
    contact: { email: '', phone: '', whatsapp: '', linkedin: '', github: '', instagram: '' },
    messages: []
  };
}

// Read Portfolio Data
export async function getPortfolioData(): Promise<PortfolioData> {
  // Automatically copy profile picture from brain artifacts if it exists
  try {
    const sourceImagePath = 'C:\\Users\\ASUS vivobook\\.gemini\\antigravity\\brain\\0b66ee91-cfa1-47c7-aea1-48670eb8d864\\media__1782582692200.jpg';
    const destImagePath = path.join(process.cwd(), 'public/profile.jpg');
    if (fs.existsSync(sourceImagePath)) {
      const destDir = path.dirname(destImagePath);
      if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
      }
      fs.copyFileSync(sourceImagePath, destImagePath);
    }
  } catch (err) {
    console.error('Failed to copy profile photo:', err);
  }

  if (hasBlobToken()) {
    try {
      const url = await getBlobUrl();
      if (url) {
        const response = await fetch(url, { cache: 'no-store' });
        if (response.ok) {
          return await response.json();
        }
      }
    } catch (error) {
      console.error('Error fetching data from Vercel Blob, falling back to local:', error);
    }
  }
  return readLocalData();
}

// Save Portfolio Data
export async function savePortfolioData(data: PortfolioData): Promise<boolean> {
  if (hasBlobToken()) {
    try {
      await put('portfolio.json', JSON.stringify(data, null, 2), {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
      });
      return true;
    } catch (error) {
      console.error('Error writing data to Vercel Blob:', error);
      // fallback to writing local if vercel blob write fails
    }
  }

  // Local fallback write
  try {
    const dir = path.dirname(LOCAL_DATA_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(LOCAL_DATA_PATH, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing local data:', error);
    return false;
  }
}

// Upload Media Asset
export async function uploadAsset(filename: string, fileBuffer: Buffer | File): Promise<string> {
  if (hasBlobToken()) {
    try {
      const blob = await put(`uploads/${filename}`, fileBuffer, {
        access: 'public',
        addRandomSuffix: true,
      });
      return blob.url;
    } catch (error) {
      console.error('Vercel Blob upload failed, falling back to local file upload:', error);
    }
  }

  // Local fallback asset upload
  try {
    const uploadDir = path.join(process.cwd(), 'public/uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const uniqueName = `${Date.now()}-${filename}`;
    const filePath = path.join(uploadDir, uniqueName);
    
    if (fileBuffer instanceof File) {
      const arrayBuffer = await fileBuffer.arrayBuffer();
      fs.writeFileSync(filePath, Buffer.from(arrayBuffer));
    } else {
      fs.writeFileSync(filePath, fileBuffer);
    }
    
    return `/uploads/${uniqueName}`;
  } catch (error) {
    console.error('Local upload failed:', error);
    throw new Error('Upload failed');
  }
}
