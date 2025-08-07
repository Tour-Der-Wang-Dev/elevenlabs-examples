import { useState, useEffect } from 'react'
import { Layout } from './components/layout/Layout'
import { DashboardSection } from './components/sections/DashboardSection'
import { DemosSection } from './components/sections/DemosSection'
import { AnalyticsSection } from './components/sections/AnalyticsSection'
import { TTSSection } from './components/sections/TTSSection'
import { MarketplaceSection } from './components/sections/MarketplaceSection'
import { CollaborationSection } from './components/sections/CollaborationSection'
import { AuthModal } from './components/auth/AuthModal'
import { getCurrentUser, supabase } from './lib/supabase'
import type { User } from '@supabase/supabase-js'

function App() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [user, setUser] = useState<User | null>(null)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check initial auth state
    const checkUser = async () => {
      const { user } = await getCurrentUser()
      setUser(user)
      setIsLoading(false)
    }

    checkUser()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null)
        if (event === 'SIGNED_IN') {
          setIsAuthModalOpen(false)
        }
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const renderSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardSection onSectionChange={setActiveSection} />
      case 'demos':
        return <DemosSection />
      case 'analytics':
        return <AnalyticsSection />
      case 'tts':
        return <TTSSection />
      case 'marketplace':
        return <MarketplaceSection />
      case 'collaboration':
        return <CollaborationSection />
      default:
        return <DashboardSection onSectionChange={setActiveSection} />
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground">Loading VoiceTech Hub...</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Layout 
        activeSection={activeSection} 
        onSectionChange={setActiveSection}
      >
        {renderSection()}
      </Layout>

      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => setIsAuthModalOpen(false)}
      />
    </>
  )
}

export default App
