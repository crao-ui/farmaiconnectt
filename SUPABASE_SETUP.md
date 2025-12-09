# Supabase Setup Guide for Your New Project

## ✅ Configuration Updates Complete

Your app is now configured to work with your Supabase account:

### Updated Files:
1. **`.env`** - Updated with your new credentials:
   - `VITE_SUPABASE_URL=https://zemnqtppiowdvvvtyjmc.supabase.co`
   - `VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_PRkJgiexaR2Mn-dPvFqd7g_tyS_3zrb`
   - `VITE_SUPABASE_PROJECT_ID=zemnqtppiowdvvvtyjmc`

2. **`supabase/config.toml`** - Updated project ID to match your new Supabase project

3. **Development Server** - Will use the new credentials automatically after changes

---

## 🗄️ Setting Up Database Tables

To create all the necessary tables in your Supabase project, follow these steps:

### Option 1: Use Supabase Dashboard (Recommended - Easiest)

1. Go to your Supabase Dashboard: https://supabase.com/dashboard
2. Select your project: **zemnqtppiowdvvvtyjmc**
3. Click on **SQL Editor** in the left sidebar
4. Click **New Query**
5. Open the file: `setup-migrations.sql` in this project
6. Copy all the SQL code
7. Paste it into the SQL Editor in your Supabase dashboard
8. Click the **Run** button (▶️)

This will create:
- **profiles** table (user information)
- **products** table (items farmers sell)
- **orders** table (customer orders)
- **order_items** table (items in each order)
- All necessary security policies (RLS)
- Triggers for automatic timestamp updates

---

## 🔐 Security Policies Included

The migrations set up Row Level Security (RLS) with these policies:

- **Profiles**: Users can view all profiles, update their own
- **Products**: Farmers can create/update/delete their own, others can view available ones
- **Orders**: Users only see their own orders
- **Order Items**: Users only see items for their orders

---

## 🚀 Next Steps

1. **Run the migrations** (see Option 1 above)
2. **Refresh your app**: The app is already running at `http://localhost:8081/`
3. **Test authentication**: Try signing up as a farmer, consumer, or admin
4. **Create products**: If you sign up as a farmer, you can create products
5. **Place orders**: Sign up as a consumer and place orders from farmers

---

## 📝 Environment Variables Used

The app reads these from your `.env` file:
- `VITE_SUPABASE_URL` - Your Supabase URL
- `VITE_SUPABASE_PUBLISHABLE_KEY` - Your public API key
- `VITE_SUPABASE_PROJECT_ID` - Your project ID

---

## ⚠️ Important Notes

- Never share your `VITE_SUPABASE_PUBLISHABLE_KEY` publicly
- The `.env` file is already in `.gitignore` for security
- All tables have Row Level Security enabled for data protection
- Auth triggers automatically create user profiles on signup

---

## 🆘 Troubleshooting

If you encounter any issues:

1. **Check credentials**: Make sure the URL and keys in `.env` are correct
2. **Verify migrations**: Ensure all SQL ran successfully in the dashboard
3. **Clear cache**: Try Ctrl+Shift+Del in your browser to clear cache
4. **Check console**: Open DevTools (F12) and check for error messages

---

## 📞 Key Features Ready

- ✅ User authentication (farmers, consumers, admins, distributors)
- ✅ Product listings and management
- ✅ Order creation and tracking
- ✅ Role-based access control
- ✅ Automatic profile creation on signup
- ✅ Real-time database integration

Happy farming! 🌾
