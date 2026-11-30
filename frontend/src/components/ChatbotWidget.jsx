import { Suspense, lazy, useEffect, useState } from 'react'

// Lazy-load the full chat panel (and its DOMPurify / axios dependencies) only when opened.
const ChatbotPanel = lazy(() => import('./ChatbotPanel'))

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [hasOpened, setHasOpened] = useState(false)
  const [adminMode, setAdminMode] = useState(() => {
    return localStorage.getItem('chatbot_admin_mode') === 'true'
  })
  const [chatbotEnabled, setChatbotEnabled] = useState(() => {
    const saved = localStorage.getItem('chatbot_enabled')
    return saved === null ? true : saved === 'true'
  })

  const openChat = () => {
    setHasOpened(true)
    setIsOpen(true)
  }

  useEffect(() => {
    const handleOpenChatbot = () => {
      setHasOpened(true)
      setIsOpen(true)
    }
    window.addEventListener('openChatbot', handleOpenChatbot)
    return () => window.removeEventListener('openChatbot', handleOpenChatbot)
  }, [])

  useEffect(() => {
    if (hasOpened) return
    window.resetChatbot = () => {
      localStorage.setItem('chatbot_enabled', 'true')
      setChatbotEnabled(true)
    }
    return () => {
      delete window.resetChatbot
    }
  }, [hasOpened])

  return (
    <>
      {!isOpen && (chatbotEnabled || adminMode) && (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 pointer-events-auto">
          <div className="relative">
            <button onClick={openChat} className="club-button gold chat-launcher">
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z"
                />
              </svg>
              Ask a question
            </button>
          </div>
        </div>
      )}

      {hasOpened && (
        <Suspense
          fallback={
            isOpen ? (
              <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 pointer-events-auto">
                <span className="club-button gold chat-launcher" role="status">
                  Loading chat…
                </span>
              </div>
            ) : null
          }
        >
          <ChatbotPanel
            isOpen={isOpen}
            onClose={() => setIsOpen(false)}
            chatbotEnabled={chatbotEnabled}
            setChatbotEnabled={setChatbotEnabled}
            adminMode={adminMode}
            setAdminMode={setAdminMode}
          />
        </Suspense>
      )}
    </>
  )
}

export default ChatbotWidget
