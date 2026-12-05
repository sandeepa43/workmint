import { ProfileEditor } from "@/components/profile/profile-editor";
import { guides } from "@/lib/guides";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: guides.profile.title,
  description: guides.profile.description,
  path: guides.profile.path,
  index: false,
});

const Page = () => <ProfileEditor />;

export default Page;
