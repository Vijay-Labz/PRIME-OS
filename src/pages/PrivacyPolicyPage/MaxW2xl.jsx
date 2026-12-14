const flexData = [
  {"text1": "Device and usage data: Information about your device and the features you use. This includes data about your hardware and software, product performance, and configuration settings."},
  {"text1": "Payment and account history: Information regarding items you purchase and related account activity."},
  {"text1": "Browsing history: Details about the webpages you visit."},
  {"text1": "Device, connectivity, and configuration data: Information about your device’s configuration, operating systems, installed software, product keys, IP addresses, and nearby networks, such as Wi-Fi access points."},
  {"text1": "Error reports and performance data: Information about any issues or errors that arise while using Primebook products, including reports on software or hardware crashes."},
  {"text1": "Troubleshooting and support data: Information you provide when seeking technical assistance, such as details about the Services you're using, your contact or authentication data, and the content of your communications. If you reach out for customer support, your phone calls, chats, or other communications may be monitored or recorded."},
  {"text1": "Bot interactions: Data about how you use chatbots and virtual assistants, if any within Primebook products, including those from third parties."},
  {"text1": "Interests and preferences: Data related to your preferences and interests, such as favorite sports teams, preferred programming languages, stock market preferences, or cities you monitor for weather or traffic updates. In addition to what you explicitly provide, your interests can be inferred based on your interactions with various services or websites using our technologies."},
  {"text1": "Content consumption data: Information on media (such as TV shows, videos, music, eBooks, applications, and games) that you access through Primebook products."},
  {"text1": "Searches and commands: Data on search queries or commands when using Primebook products, including interactions with any built-in or third-party tools."},
  {"text1": "Voice data: Audio data, such as voice recordings for search queries, commands, or dictation, which may also capture background sounds."},
  {"text1": "Text, inking, and typing data: Information related to your inputs through typing, inking, or text entry, including the placement of your stylus or inking instrument on the device."},
  {"text1": "Images: Images and related metadata collected when you use image-based services, including photos you upload."},
  {"text1": "Contacts and relationships: Data related to your contacts and interactions with others when using communication or productivity features within Primebook products."},
  {"text1": "Social data: Information about your interactions and relationships with others, including your engagements (such as likes, comments, and events) involving individuals or organisations."},
  {"text1": "Location data: Information about your device’s location, which could be precise (such as GPS data) or inferred (such as IP address or based on your account profile settings, including city or postcode)."},
  {"text1": "Other inputs: Data related to other inputs, such as button presses on a controller or data from sensors (e.g., step counters) depending on the Products you are using. If you participate in an event or competition, we may collect the data you provide during registration or through the event activities."},
  {"text1": "Content: We may collect data from files and communications you create, upload, transmit, or receive using Primebook products. For example, if you send a file through a messaging platform, we will collect the content of the file to deliver it."},
  {"text1": "Communications: This includes data from messages, emails, calls, meetings, or chat interactions, including audio, video, or text that you type, ink, or dictate."},
  {"text1": "Photos, images, and media content: Information about media you store or process through our cloud or related services, such as photos, songs, videos, or documents."},
  {"text1": "Additional Information. Logs, location details, survey responses, and optional details such as social background and affirmative action eligibility are also collected, along with information exchanged between Users and the Company, as well as data shared through linked social media accounts."},
];

function Flex({ text1 }) {
  return (
    <li className="flex gap-3 font-prime-heading text-base leading-relaxed text-white/70">
      <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-prime-neon" />
      <span>
        {text1}
      </span>
    </li>
  );
}

export default function MaxW2xl() {
  return (
    <ul className="max-w-2xl space-y-2 mt-4">
      {flexData.map((item, index) => (
        <Flex key={index} {...item} />
      ))}
    </ul>
  );
}
