# Instagram Feed Integration Guide

## Overview

The landing page now includes a dynamic Instagram feed section that displays posts from [@bioaradhya_homeopathy](https://www.instagram.com/bioaradhya_homeopathy/). Currently, it uses fallback images, but can be easily upgraded to fetch real Instagram posts.

## Current Implementation

### What's Working Now

1. **Instagram Section**: Located on the homepage, displaying 5 posts in a grid
2. **Clickable Posts**: Each post links to the Instagram profile
3. **Hover Effects**: Instagram icon overlay appears on hover
4. **Responsive Design**: Mobile-friendly horizontal scroll on smaller screens
5. **Loading State**: Skeleton loaders while content is being fetched
6. **Updated Profile Link**: Correctly points to `@bioaradhya_homeopathy`

### Component Location

- **Component**: `InstagramFeed` in `src/App.tsx`
- **Section**: `.social-section` on the HomePage
- **Styling**: `src/index.css` (lines for `.social-section`, `.instagram-post`, etc.)

## How to Enable Real Instagram Feed

To display actual posts from the Instagram account, you'll need to set up the Instagram Basic Display API. Here's how:

### Option 1: Instagram Basic Display API (Recommended for Personal Accounts)

#### Step 1: Create a Facebook App

1. Go to [Facebook Developers](https://developers.facebook.com/)
2. Create a new app or use an existing one
3. Add the **Instagram Basic Display** product to your app

#### Step 2: Configure Instagram Basic Display

1. In your app dashboard, go to **Products** → **Instagram Basic Display** → **Basic Display**
2. Click **Create New App**
3. Fill in the required information:
   - **Display Name**: Bioaradhya Homeopathy Website
   - **Valid OAuth Redirect URIs**: Your website URL (e.g., `https://yourdomain.com/auth/instagram/callback`)
   - **Deauthorize Callback URL**: `https://yourdomain.com/auth/instagram/deauth`
   - **Data Deletion Request URL**: `https://yourdomain.com/auth/instagram/delete`

#### Step 3: Get Your Instagram User ID

1. Add an Instagram Test User in the **Roles** section
2. Accept the invitation from your Instagram account
3. Generate an access token following the [Instagram Basic Display API documentation](https://developers.facebook.com/docs/instagram-basic-display-api/getting-started)

#### Step 4: Implement the API Call

Update the `InstagramFeed` component in `src/App.tsx`:

```tsx
function InstagramFeed() {
  const [posts, setPosts] = useState<Array<{ 
    id: string; 
    media_url: string; 
    permalink: string; 
    caption?: string;
    media_type: string;
  }>>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const INSTAGRAM_ACCESS_TOKEN = 'YOUR_ACCESS_TOKEN_HERE';
  const INSTAGRAM_USER_ID = 'YOUR_USER_ID_HERE';

  useEffect(() => {
    async function fetchInstagramPosts() {
      try {
        const response = await fetch(
          `https://graph.instagram.com/${INSTAGRAM_USER_ID}/media?fields=id,caption,media_type,media_url,permalink,thumbnail_url&access_token=${INSTAGRAM_ACCESS_TOKEN}&limit=5`
        );
        
        if (!response.ok) throw new Error('Failed to fetch Instagram posts');
        
        const data = await response.json();
        
        // Filter for images only (optional)
        const imagePosts = data.data.filter((post: any) => 
          post.media_type === 'IMAGE' || post.media_type === 'CAROUSEL_ALBUM'
        );
        
        setPosts(imagePosts.slice(0, 5));
        setLoading(false);
      } catch (err) {
        console.error('Instagram API Error:', err);
        setError(true);
        // Fall back to static images
        setPosts(fallbackImages.map((url, idx) => ({
          id: `post-${idx}`,
          media_url: url,
          permalink: 'https://www.instagram.com/bioaradhya_homeopathy/',
          media_type: 'IMAGE'
        })));
        setLoading(false);
      }
    }

    fetchInstagramPosts();
  }, []);

  // Rest of the component remains the same...
}
```

### Option 2: Instagram Graph API (For Business Accounts)

If the account is an Instagram Business or Creator account connected to a Facebook Page:

1. Convert your Instagram account to a Business or Creator account
2. Connect it to a Facebook Page
3. Use the [Instagram Graph API](https://developers.facebook.com/docs/instagram-api)
4. Get a Page Access Token
5. Use the `/instagram_business_account/media` endpoint

### Option 3: Third-Party Services (Easiest but Paid)

For a simpler solution without dealing with API tokens:

1. **Instagram Feed by Elfsight**: [elfsight.com/instagram-feed-instashow](https://elfsight.com/instagram-feed-instashow/)
2. **Juicer**: [juicer.io](https://www.juicer.io/)
3. **Curator.io**: [curator.io](https://curator.io/)
4. **SnapWidget**: [snapwidget.com](https://snapwidget.com/)

These services provide embed codes that you can integrate directly into the component.

### Option 4: Server-Side Proxy (Most Secure)

Create a backend endpoint that:

1. Stores your Instagram access token securely
2. Fetches posts from Instagram API
3. Caches results to avoid rate limits
4. Serves the data to your frontend

Example backend endpoint (Node.js/Express):

```javascript
// backend/routes/instagram.js
app.get('/api/instagram/posts', async (req, res) => {
  try {
    const response = await fetch(
      `https://graph.instagram.com/${process.env.INSTAGRAM_USER_ID}/media?fields=id,caption,media_type,media_url,permalink&access_token=${process.env.INSTAGRAM_ACCESS_TOKEN}&limit=5`
    );
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch posts' });
  }
});
```

Then update the frontend:

```tsx
const response = await fetch('/api/instagram/posts');
const data = await response.json();
setPosts(data.data);
```

## Access Token Management

### Long-Lived Access Tokens

Instagram access tokens expire. To get a long-lived token (60 days):

```bash
curl -i -X GET "https://graph.instagram.com/access_token
  ?grant_type=ig_exchange_token
  &client_secret={instagram-app-secret}
  &access_token={short-lived-access-token}"
```

### Auto-Refresh Token

Set up a cron job or scheduled task to refresh your access token before it expires:

```bash
curl -i -X GET "https://graph.instagram.com/refresh_access_token
  ?grant_type=ig_refresh_token
  &access_token={long-lived-access-token}"
```

## Environment Variables

Create a `.env` file in your project root:

```env
VITE_INSTAGRAM_ACCESS_TOKEN=your_access_token_here
VITE_INSTAGRAM_USER_ID=your_user_id_here
```

Then access in your component:

```tsx
const INSTAGRAM_ACCESS_TOKEN = import.meta.env.VITE_INSTAGRAM_ACCESS_TOKEN;
const INSTAGRAM_USER_ID = import.meta.env.VITE_INSTAGRAM_USER_ID;
```

**⚠️ Security Note**: Never commit your `.env` file to version control. Add it to `.gitignore`.

## Customization Options

### Change Number of Posts

In the API call URL, modify the `limit` parameter:

```tsx
// Show 8 posts instead of 5
?limit=8
```

And update the grid layout in CSS to accommodate more posts:

```css
.social-grid { 
  grid-template-columns: repeat(8, 1fr); /* or auto-fit */
}
```

### Add Post Captions

Display captions on hover by updating the component:

```tsx
<a href={post.permalink} className="instagram-post">
  <img src={post.media_url} alt={post.caption || 'Instagram post'} />
  <span className="instagram-overlay">
    <Icon name="instagram" />
    {post.caption && (
      <p className="instagram-caption">
        {post.caption.substring(0, 100)}...
      </p>
    )}
  </span>
</a>
```

### Filter by Hashtag

If you want to show only posts with specific hashtags:

```tsx
const filteredPosts = data.data.filter((post: any) => 
  post.caption && post.caption.includes('#bioaradhya')
);
```

## Troubleshooting

### Common Issues

1. **CORS Errors**: Use a backend proxy or enable CORS on your server
2. **Rate Limiting**: Instagram limits API calls. Cache responses and refresh every 6-12 hours
3. **Token Expiration**: Set up automated token refresh
4. **Media Type Errors**: Some posts are videos. Filter for `media_type === 'IMAGE'`

### Fallback Behavior

The current implementation automatically falls back to static images if the API fails. This ensures the page always displays content even if:

- Instagram API is down
- Access token expires
- Network request fails
- Rate limit is exceeded

## Testing

Test the implementation:

1. Check browser console for API errors
2. Verify images load correctly
3. Test on mobile devices (responsive grid)
4. Click posts to ensure links work
5. Test with network throttling (slow 3G)

## Performance Optimization

1. **Lazy Load Images**: Add `loading="lazy"` to img tags
2. **Image Optimization**: Use Instagram's thumbnail URLs for faster loading
3. **Cache API Responses**: Store in localStorage with expiry
4. **Reduce Bundle Size**: Import only needed parts of libraries

## Next Steps

1. Choose an integration method (API, third-party, or proxy)
2. Set up Instagram app and get credentials
3. Update the `InstagramFeed` component with real API calls
4. Test thoroughly in development
5. Set up token refresh mechanism
6. Deploy to production

## Support

For Instagram API help:
- [Instagram Basic Display API Documentation](https://developers.facebook.com/docs/instagram-basic-display-api)
- [Instagram Graph API Documentation](https://developers.facebook.com/docs/instagram-api)
- [Facebook Developer Community](https://developers.facebook.com/community/)

For implementation questions, refer to the Vite + React documentation and your hosting provider's environment variable setup guide.
