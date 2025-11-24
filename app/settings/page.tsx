'use client';

import { useState, useEffect } from 'react';
import { useTheme } from 'next-themes';
import {
  User,
  Bell,
  Shield,
  CreditCard,
  Users,
  Key,
  Palette,
  Sun,
  Moon,
  Monitor,
  Sparkles,
  Layers,
  Check,
  Plug,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AppLayout } from '@/components/layout/AppLayout';
import { cn } from '@/lib/utils';
import { getExaApiKey, setExaApiKey, clearExaApiKey, isValidExaApiKey } from '@/lib/api-keys';

const themes = [
  {
    id: 'light',
    name: 'Light',
    description: 'Clean and professional',
    icon: Sun,
    preview: 'bg-white border-gray-200',
  },
  {
    id: 'dark',
    name: 'Dark',
    description: 'Easy on the eyes',
    icon: Moon,
    preview: 'bg-gray-900 border-gray-700',
  },
  {
    id: 'system',
    name: 'System',
    description: 'Follow system preference',
    icon: Monitor,
    preview: 'bg-gradient-to-r from-white to-gray-900 border-gray-400',
  },
  {
    id: 'talist',
    name: 'Talist Purple',
    description: 'Brand purple theme',
    icon: Sparkles,
    preview: 'bg-purple-50 border-purple-300',
  },
  {
    id: 'talist-dark',
    name: 'Talist Dark',
    description: 'Dark purple variant',
    icon: Sparkles,
    preview: 'bg-purple-950 border-purple-700',
  },
  {
    id: 'neo',
    name: 'Neobrutalism',
    description: 'Bold and playful',
    icon: Layers,
    preview: 'bg-purple-100 border-black border-2',
  },
  {
    id: 'neo-dark',
    name: 'Neo Dark',
    description: 'Dark neobrutalism',
    icon: Layers,
    preview: 'bg-purple-900 border-black border-2',
  },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);

  // Exa API Key state
  const [exaApiKey, setExaApiKeyState] = useState('');
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKeySaved, setApiKeySaved] = useState(false);
  const [apiKeyError, setApiKeyError] = useState('');

  // Load Exa API key on mount
  useEffect(() => {
    const savedKey = getExaApiKey();
    if (savedKey) {
      setExaApiKeyState(savedKey);
      setApiKeySaved(true);
    }
  }, []);

  const handleSaveExaApiKey = () => {
    if (!exaApiKey.trim()) {
      setApiKeyError('API key cannot be empty');
      return;
    }
    if (!isValidExaApiKey(exaApiKey)) {
      setApiKeyError('Invalid API key format. Key should be at least 20 characters.');
      return;
    }
    setExaApiKey(exaApiKey);
    setApiKeySaved(true);
    setApiKeyError('');
  };

  const handleClearExaApiKey = () => {
    clearExaApiKey();
    setExaApiKeyState('');
    setApiKeySaved(false);
    setApiKeyError('');
  };

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-2">Settings</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>

        <Tabs defaultValue="profile" className="space-y-4 sm:space-y-6">
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <TabsList className="inline-flex w-auto min-w-full sm:grid sm:w-full sm:grid-cols-7 gap-1">
              <TabsTrigger value="profile" className="flex-shrink-0 px-3 sm:px-4">
                <User className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
              <TabsTrigger value="appearance" className="flex-shrink-0 px-3 sm:px-4">
                <Palette className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Appearance</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="flex-shrink-0 px-3 sm:px-4">
                <Bell className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="flex-shrink-0 px-3 sm:px-4">
                <Shield className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Security</span>
              </TabsTrigger>
              <TabsTrigger value="integrations" className="flex-shrink-0 px-3 sm:px-4">
                <Plug className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Integrations</span>
              </TabsTrigger>
              <TabsTrigger value="billing" className="flex-shrink-0 px-3 sm:px-4">
                <CreditCard className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Billing</span>
              </TabsTrigger>
              <TabsTrigger value="team" className="flex-shrink-0 px-3 sm:px-4">
                <Users className="w-4 h-4 sm:mr-2" />
                <span className="hidden sm:inline">Team</span>
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-4 sm:space-y-6">
            <Card className="p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold mb-4">Profile Information</h3>

              <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mb-6">
                <Avatar className="w-16 h-16 sm:w-20 sm:h-20">
                  <AvatarImage src="/avatar-placeholder.jpg" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="space-y-2 text-center sm:text-left">
                  <Button size="sm">Upload Photo</Button>
                  <p className="text-xs text-muted-foreground">
                    JPG, PNG or GIF. Max size 2MB
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input id="firstName" placeholder="John" defaultValue="John" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input id="lastName" placeholder="Doe" defaultValue="Doe" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" defaultValue="john@example.com" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input id="company" placeholder="Acme Inc" defaultValue="Acme Inc" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Role</Label>
                  <Input id="role" placeholder="Recruiter" defaultValue="Talent Acquisition Lead" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select defaultValue="utc-7">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="utc-7">Pacific Time (UTC-7)</SelectItem>
                      <SelectItem value="utc-6">Mountain Time (UTC-6)</SelectItem>
                      <SelectItem value="utc-5">Central Time (UTC-5)</SelectItem>
                      <SelectItem value="utc-4">Eastern Time (UTC-4)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button>Save Changes</Button>
              </div>
            </Card>
          </TabsContent>

          {/* Appearance Tab */}
          <TabsContent value="appearance" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-2">Theme</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Choose your preferred color theme for the application
              </p>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {themes.map((t) => {
                  const Icon = t.icon;
                  const isSelected = theme === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setTheme(t.id)}
                      className={cn(
                        'relative flex flex-col items-start p-4 rounded-lg border-2 transition-all text-left',
                        isSelected
                          ? 'border-primary bg-primary/5 ring-2 ring-primary ring-offset-2'
                          : 'border-border hover:border-primary/50 hover:bg-accent/50'
                      )}
                    >
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <div className={cn('w-full h-12 rounded-md mb-3 border', t.preview)} />
                      <div className="flex items-center gap-2 mb-1">
                        <Icon className="w-4 h-4" />
                        <span className="font-medium text-sm">{t.name}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{t.description}</span>
                    </button>
                  );
                })}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Display Preferences</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Compact Mode</p>
                    <p className="text-sm text-muted-foreground">
                      Reduce spacing and padding for a denser layout
                    </p>
                  </div>
                  <Switch />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Animations</p>
                    <p className="text-sm text-muted-foreground">
                      Enable smooth transitions and animations
                    </p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Email Notifications</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">New Candidate Matches</p>
                    <p className="text-sm text-muted-foreground">
                      Get notified when new candidates match your search criteria
                    </p>
                  </div>
                  <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Campaign Updates</p>
                    <p className="text-sm text-muted-foreground">
                      Receive updates on your outreach campaigns
                    </p>
                  </div>
                  <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium">Weekly Digest</p>
                    <p className="text-sm text-muted-foreground">
                      Get a weekly summary of your recruiting activity
                    </p>
                  </div>
                  <Switch checked={weeklyDigest} onCheckedChange={setWeeklyDigest} />
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Notification Preferences</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Email Frequency</Label>
                  <Select defaultValue="realtime">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="realtime">Real-time</SelectItem>
                      <SelectItem value="hourly">Hourly Digest</SelectItem>
                      <SelectItem value="daily">Daily Digest</SelectItem>
                      <SelectItem value="weekly">Weekly Digest</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Change Password</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input id="currentPassword" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Confirm New Password</Label>
                  <Input id="confirmPassword" type="password" />
                </div>
                <Button>Update Password</Button>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Two-Factor Authentication</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Add an extra layer of security to your account
              </p>
              <Button variant="outline">
                <Shield className="w-4 h-4 mr-2" />
                Enable 2FA
              </Button>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">API Keys</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Manage API keys for integrations
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center gap-3">
                    <Key className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">Production API Key</p>
                      <p className="text-xs text-muted-foreground">Created Jan 15, 2025</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Revoke</Button>
                </div>
                <Button variant="outline" className="w-full">
                  <Key className="w-4 h-4 mr-2" />
                  Generate New API Key
                </Button>
              </div>
            </Card>
          </TabsContent>

          {/* Integrations Tab */}
          <TabsContent value="integrations" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold mb-2">Exa AI Integration</h3>
                  <p className="text-sm text-muted-foreground">
                    Connect your Exa API key to enable AI-powered candidate search using Exa's semantic search capabilities.
                  </p>
                </div>
                <a
                  href="https://exa.ai"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline flex items-center gap-1 text-sm"
                >
                  Get API Key
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="exaApiKey">Exa API Key</Label>
                  <div className="relative">
                    <Input
                      id="exaApiKey"
                      type={showApiKey ? 'text' : 'password'}
                      placeholder="Enter your Exa API key"
                      value={exaApiKey}
                      onChange={(e) => {
                        setExaApiKeyState(e.target.value);
                        setApiKeySaved(false);
                        setApiKeyError('');
                      }}
                      className={cn(
                        'pr-10',
                        apiKeyError && 'border-red-500 focus-visible:ring-red-500'
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowApiKey(!showApiKey)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showApiKey ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  {apiKeyError && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {apiKeyError}
                    </p>
                  )}
                  {apiKeySaved && !apiKeyError && (
                    <p className="text-sm text-green-600 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      API key saved successfully
                    </p>
                  )}
                </div>

                <div className="flex gap-3">
                  <Button onClick={handleSaveExaApiKey} disabled={!exaApiKey.trim() || apiKeySaved}>
                    {apiKeySaved ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Saved
                      </>
                    ) : (
                      'Save API Key'
                    )}
                  </Button>
                  {apiKeySaved && (
                    <Button variant="outline" onClick={handleClearExaApiKey}>
                      Clear Key
                    </Button>
                  )}
                </div>
              </div>

              <Separator className="my-6" />

              <div className="bg-muted/50 rounded-lg p-4">
                <h4 className="font-medium mb-2">How it works</h4>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">1.</span>
                    Sign up at exa.ai and get your API key
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">2.</span>
                    Paste your API key above and save it
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary font-bold">3.</span>
                    Start searching for candidates using AI-powered semantic search
                  </li>
                </ul>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Other Integrations</h3>
              <p className="text-sm text-muted-foreground mb-4">
                More integrations coming soon. We're working on connecting with popular ATS platforms, email providers, and more.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {['LinkedIn', 'Greenhouse', 'Lever', 'Workday', 'Gmail', 'Outlook'].map((integration) => (
                  <div
                    key={integration}
                    className="p-4 border rounded-lg text-center opacity-50"
                  >
                    <p className="font-medium">{integration}</p>
                    <p className="text-xs text-muted-foreground">Coming Soon</p>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Billing Tab */}
          <TabsContent value="billing" className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Current Plan</h3>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-2xl font-bold">Professional</p>
                  <p className="text-muted-foreground">$99/month</p>
                </div>
                <Button>Upgrade Plan</Button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <p className="text-2xl font-bold">500</p>
                  <p className="text-sm text-muted-foreground">Candidates/month</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <p className="text-2xl font-bold">10</p>
                  <p className="text-sm text-muted-foreground">Team Members</p>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <p className="text-2xl font-bold">∞</p>
                  <p className="text-sm text-muted-foreground">AI Searches</p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Payment Method</h3>
              <div className="flex items-center justify-between p-4 border rounded-lg mb-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-8 h-8 text-muted-foreground" />
                  <div>
                    <p className="font-medium">•••• •••• •••• 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/25</p>
                  </div>
                </div>
                <Button variant="outline" size="sm">Update</Button>
              </div>
              <Button variant="outline">Add Payment Method</Button>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Billing History</h3>
              <div className="space-y-3">
                {[
                  { date: 'Jan 1, 2025', amount: '$99.00', status: 'Paid' },
                  { date: 'Dec 1, 2024', amount: '$99.00', status: 'Paid' },
                  { date: 'Nov 1, 2024', amount: '$99.00', status: 'Paid' },
                ].map((invoice, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{invoice.date}</p>
                      <p className="text-sm text-muted-foreground">{invoice.amount}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-green-600 font-medium">{invoice.status}</span>
                      <Button variant="ghost" size="sm">Download</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          {/* Team Tab */}
          <TabsContent value="team" className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Team Members</h3>
                <Button size="sm">
                  <Users className="w-4 h-4 mr-2" />
                  Invite Member
                </Button>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'John Doe', email: 'john@example.com', role: 'Admin', avatar: 'JD' },
                  { name: 'Jane Smith', email: 'jane@example.com', role: 'Recruiter', avatar: 'JS' },
                  { name: 'Mike Johnson', email: 'mike@example.com', role: 'Recruiter', avatar: 'MJ' },
                ].map((member, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{member.avatar}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Select defaultValue={member.role.toLowerCase()}>
                        <SelectTrigger className="w-[140px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">Admin</SelectItem>
                          <SelectItem value="recruiter">Recruiter</SelectItem>
                          <SelectItem value="viewer">Viewer</SelectItem>
                        </SelectContent>
                      </Select>
                      <Button variant="ghost" size="sm">Remove</Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Pending Invitations</h3>
              <p className="text-sm text-muted-foreground">
                No pending invitations
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
