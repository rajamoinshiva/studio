import Image from "next/image";
import { Mail, Phone, MapPin, User, Hash } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const userImage = PlaceHolderImages.find(img => img.id === 'user-photo');

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <main className="flex-1 p-4 md:p-8 lg:p-12">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1 flex flex-col items-center text-center">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-primary shadow-lg mb-4">
              {userImage && (
                <Image
                  src={userImage.imageUrl}
                  alt="Ram's Photo"
                  width={192}
                  height={192}
                  className="object-cover"
                  data-ai-hint={userImage.imageHint}
                />
              )}
            </div>
            <h1 className="text-4xl font-bold text-primary">Ram</h1>
            <p className="text-xl text-muted-foreground">Software Developer</p>
            <div className="mt-6 space-y-3 text-left">
              <div className="flex items-center gap-3">
                <User className="h-5 w-5 text-primary" />
                <span>Ram</span>
              </div>
              <div className="flex items-center gap-3">
                <Hash className="h-5 w-5 text-primary" />
                <span>4543</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-primary" />
                <a href="mailto:ram4543@example.com" className="hover:underline">
                  ram4543@example.com
                </a>
              </div>
            </div>
          </div>
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>About Me</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  I am a passionate and dedicated software developer with a knack for creating elegant solutions to complex problems. With a strong foundation in modern web technologies, I enjoy building dynamic and responsive applications that provide seamless user experiences. I am always eager to learn new skills and take on challenging projects.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {["React", "Next.js", "TypeScript", "Node.js", "Tailwind CSS", "Firebase"].map(skill => (
                    <div key={skill} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm">
                      {skill}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Projects</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold">Project One</h3>
                  <p className="text-sm text-muted-foreground">A brief description of a cool project you've worked on. Highlight the technologies used and your role.</p>
                </div>
                <div>
                  <h3 className="font-semibold">Project Two</h3>
                  <p className="text-sm text-muted-foreground">Another description for a different project. Emphasize the impact and the challenges you overcame.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <footer className="py-4 text-center text-muted-foreground text-sm border-t">
        <p>&copy; {new Date().getFullYear()} Ram. All rights reserved.</p>
      </footer>
    </div>
  );
}
