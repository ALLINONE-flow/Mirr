import DoctorChatDock from "@/components/chat/doctor-chat-dock"

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      {children}
      <DoctorChatDock />
    </div>
  )
}

