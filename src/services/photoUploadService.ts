import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { supabase } from '../lib/supabase';

export interface ClientPhoto {
  id: string;
  url: string;
  uploaded_at: string;
}

class PhotoUploadService {
  private bucketName = 'client-photos';

  /**
   * Request camera roll permissions
   */
  async requestPermissions(): Promise<boolean> {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    return status === 'granted';
  }

  /**
   * Pick image from gallery
   */
  async pickImage(): Promise<ImagePicker.ImagePickerAsset | null> {
    const hasPermission = await this.requestPermissions();
    
    if (!hasPermission) {
      throw new Error('Permission to access camera roll is required');
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.8,
    });

    if (result.canceled) {
      return null;
    }

    return result.assets[0];
  }

  /**
   * Upload photo to Supabase Storage
   */
  async uploadPhoto(
    coachId: string,
    clientId: string,
    imageUri: string
  ): Promise<{ url: string; path: string } | null> {
    try {
      // Generate unique filename
      const timestamp = Date.now();
      const fileName = `${timestamp}.jpg`;
      const filePath = `${coachId}/${clientId}/${fileName}`;

      // Read file as base64
      const base64 = await FileSystem.readAsStringAsync(imageUri, {
        encoding: 'base64',
      });

      // Convert base64 to arraybuffer for upload
      const arrayBuffer = Uint8Array.from(atob(base64), c => c.charCodeAt(0)).buffer;

      // Upload to Supabase Storage
      const { data, error } = await supabase.storage
        .from(this.bucketName)
        .upload(filePath, arrayBuffer, {
          contentType: 'image/jpeg',
          upsert: false,
        });

      if (error) {
        console.error('Upload error:', error);
        throw error;
      }

      // Get public URL
      const { data: urlData } = supabase.storage
        .from(this.bucketName)
        .getPublicUrl(filePath);

      return {
        url: urlData.publicUrl,
        path: filePath,
      };
    } catch (error: any) {
      console.error('Error uploading to Supabase:', (error as any).message);
      throw error;
    }
  }

  /**
   * Delete photo from Supabase Storage
   */
  async deletePhoto(filePath: string): Promise<boolean> {
    try {
      const { error } = await supabase.storage
        .from(this.bucketName)
        .remove([filePath]);

      if (error) {
        console.error('Delete error:', error);
        return false;
      }

      return true;
    } catch (error: any) {
      console.error('Error deleting photo:', error);
      return false;
    }
  }

  /**
   * Add photo to client's photos array
   */
  async addPhotoToClient(
    clientId: string,
    photoUrl: string,
    photoPath: string
  ): Promise<boolean> {
    try {
      // Get current photos
      const { data: client, error: fetchError } = await supabase
        .from('clients')
        .select('photos')
        .eq('id', clientId)
        .single();

      if (fetchError) throw fetchError;

      const currentPhotos = (client?.photos as ClientPhoto[]) || [];
      
      // Add new photo
      const newPhoto: ClientPhoto = {
        id: photoPath,
        url: photoUrl,
        uploaded_at: new Date().toISOString(),
      };

      const updatedPhotos = [...currentPhotos, newPhoto];

      // Update client
      const { error: updateError } = await supabase
        .from('clients')
        .update({ photos: updatedPhotos })
        .eq('id', clientId);

      if (updateError) throw updateError;

      return true;
    } catch (error: any) {
      console.error('Error linking photo to client:', (error as any).message);
      return false;
    }
  }

  /**
   * Remove photo from client's photos array
   */
  async removePhotoFromClient(
    clientId: string,
    photoId: string
  ): Promise<boolean> {
    try {
      // Get current photos
      const { data: client, error: fetchError } = await supabase
        .from('clients')
        .select('photos')
        .eq('id', clientId)
        .single();

      if (fetchError) throw fetchError;

      const currentPhotos = (client?.photos as ClientPhoto[]) || [];
      
      // Remove photo
      const updatedPhotos = currentPhotos.filter(p => p.id !== photoId);

      // Update client
      const { error: updateError } = await supabase
        .from('clients')
        .update({ photos: updatedPhotos })
        .eq('id', clientId);

      if (updateError) throw updateError;

      // Delete from storage
      await this.deletePhoto(photoId);

      return true;
    } catch (error: any) {
      console.error('Error removing photo from client:', error);
      return false;
    }
  }

  /**
   * Full flow: pick image and upload
   */
  async pickAndUploadPhoto(
    coachId: string,
    clientId: string
  ): Promise<ClientPhoto | null> {
    try {
      // Pick image
      const image = await this.pickImage();
      if (!image) return null;

      // Upload to storage
      const uploadResult = await this.uploadPhoto(coachId, clientId, image.uri);
      if (!uploadResult) return null;

      // Add to client record
      const success = await this.addPhotoToClient(
        clientId,
        uploadResult.url,
        uploadResult.path
      );

      if (!success) return null;

      return {
        id: uploadResult.path,
        url: uploadResult.url,
        uploaded_at: new Date().toISOString(),
      };
    } catch (error: any) {
      console.error('Error in pickAndUploadPhoto:', error);
      return null;
    }
  }
}

export const photoUploadService = new PhotoUploadService();
