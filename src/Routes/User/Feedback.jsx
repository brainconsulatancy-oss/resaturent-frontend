import React, { useState } from 'react';
import { FaStar, FaComment, FaThumbsUp, FaWind, FaUtensils, FaPaperclip, FaLink, FaExclamationCircle, FaFileAlt } from 'react-icons/fa';
import PageHeader from '../../components/workspace/PageHeader';

export const Feedback = () => {
  const [selectedTags, setSelectedTags] = useState(['Great presentation']);
  const [selectedScore, setSelectedScore] = useState(10);
  const toggleTag = tag => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const feedbackTags = [
    { icon: FaThumbsUp, text: 'Tasty' },
    { icon: FaWind, text: 'Fresh' },
    { icon: FaUtensils, text: 'Fast delivery' },
    { icon: FaComment, text: 'Great presentation' },
  ];

  const reviews = [
    {
      name: 'Alex Carter',
      avatar: 'https://i.pravatar.cc/150?u=alex',
      order: 'Pasta Primavera',
      date: '2d ago',
      review: 'Loved the freshness and portion size. Delivery was earlier than expected.',
      status: 'Published',
      statusColor: 'bg-[#e1e8e2] text-[#4c695e]',
    },
    {
      name: 'Jamie Lee',
      avatar: 'https://i.pravatar.cc/150?u=jamie',
      order: 'Sushi Box',
      date: '1w ago',
      review: 'Everything was super fresh, especially the salmon nigiri. Great packaging!',
      status: 'Helpful 12',
      statusColor: 'bg-[#e0e7d5] text-[#526a43]',
    },
    {
      name: 'Sam Rivera',
      avatar: 'https://i.pravatar.cc/150?u=sam',
      order: 'Burger Combo',
      date: '2w ago',
      review: 'Burger was good but fries arrived a bit soggy. Support offered a coupon.',
      status: 'Resolved',
      statusColor: 'bg-[#e4e7d6] text-[#24382c]',
    },
  ];

  const helpItems = [
    {
      title: "How refunds work",
      content: "Refunds are processed to your original payment within 3-5 days.",
    },
    {
      title: "Edit a submitted review",
      content: "You can edit within 7 days of posting from your Recent Reviews.",
    },
    {
      title: "Report a delivery issue",
      content: "Use Report Issue above to notify our team and attach photos.",
    },
  ];

  return (
    <div className="space-y-8">
      <PageHeader
        title="Your experience matters."
        description="Tell us about your experience. Your feedback helps us improve."
        actions={
          <>
            <button className="inline-flex items-center px-4 py-2.5 text-xs font-medium rounded-full border border-[#d4d6c9] bg-[#fcfaf4] text-[#24382c] hover:bg-[#eeefe4]">
              <FaFileAlt size={14} className="mr-2" />Leave Review
            </button>
            <button className="ws-primary">
              <FaExclamationCircle size={14} />Report Issue
            </button>
          </>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <div className="p-6 sm:p-7 ws-panel">
            <div className="flex justify-between items-start mb-4">
              <h2 className="text-2xl text-[#24382c]">Rate Your Order</h2>
              <button className="px-3.5 py-1.5 text-xs font-medium rounded-full bg-[#fcfaf4] border border-[#d4d6c9] text-[#24382c] hover:bg-[#eeefe4]">Order History</button>
            </div>
            <div className="flex items-center gap-4 p-4 bg-[#eeefe4] border border-[#d4d6c9] rounded-lg mb-6">
              <img src="https://images.unsplash.com/photo-1598866594240-a622a7523c13?q=80&w=400" alt="Pasta Primavera" className="w-16 h-16 rounded-md object-cover" />
              <div>
                <p className="font-medium text-[#24382c]">Pasta Primavera + Iced Tea</p>
                <p className="text-xs text-[#62685e]">Order #DF-8421 • Delivered 2 days ago</p>
              </div>
            </div>
            <div className="mb-6">
              <label className="block mb-2">Overall rating</label>
              <FaStar className="text-[#c5cab8] cursor-pointer" size={26} />
            </div>
            <div className="flex flex-wrap gap-2.5 mb-6">
              {feedbackTags.map(({ icon: Icon, text }) => (
                <button
                  key={text}
                  onClick={() => toggleTag(text)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-medium transition-colors ${selectedTags.includes(text) ? 'bg-[#e4e7d6] border-[#75846a] text-[#24382c]' : 'bg-[#fcfaf4] border-[#d4d6c9] text-[#62685e] hover:bg-[#eeefe4]'}`}
                >
                  <Icon size={14} />{text}
                </button>
              ))}
            </div>
            <div className="mb-6">
              <label htmlFor="comments" className="block mb-2">Comments</label>
              <textarea id="comments" rows="4" className="w-full p-3" placeholder="Share details about the food, delivery, or anything else..." aria-label="Share details about the food, delivery, or anything else..."></textarea>
            </div>
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <div className="flex gap-3">
                <button className="flex items-center px-4 py-2 text-xs font-medium rounded-full bg-[#fcfaf4] border border-[#d4d6c9] text-[#24382c] hover:bg-[#eeefe4]">
                  <FaPaperclip size={13} className="mr-2" />Add photo
                </button>
                <button className="flex items-center px-4 py-2 text-xs font-medium rounded-full bg-[#fcfaf4] border border-[#d4d6c9] text-[#24382c] hover:bg-[#eeefe4]">
                  <FaLink size={13} className="mr-2" />Add reference
                </button>
              </div>
              <div className="flex gap-3">
                <button className="px-4 py-2 text-xs font-medium rounded-full bg-[#e8ebde] text-[#24382c] hover:bg-[#dde1d0]">Save Draft</button>
                <button className="ws-primary">Submit Feedback</button>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-7 ws-panel">
            <h2 className="text-2xl text-[#24382c] mb-4">How likely are you to recommend us?</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {Array.from({ length: 11 }, (_, i) => i).map(score => (
                <button
                  key={score}
                  onClick={() => setSelectedScore(score)}
                  className={`w-10 h-10 flex items-center justify-center font-medium text-sm rounded-md border transition-colors ${selectedScore === score ? "bg-[#24382c] border-[#24382c] text-[#f4f1e8]" : 'bg-[#fcfaf4] border-[#d4d6c9] text-[#24382c] hover:bg-[#e4e7d6]'}`}
                >
                  {score}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-8">
          <div className="p-6 sm:p-7 ws-panel">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl text-[#24382c]">Recent Reviews</h2>
              <a href="#" className="text-xs font-medium text-[#b83d27] hover:underline">View All</a>
            </div>
            <div className="space-y-6">
              {reviews.map((r, i) => (
                <div key={i}>
                  <div className="flex items-start gap-3">
                    <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover" />
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <p className="font-medium text-[#24382c]">{r.name}</p>
                        <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${r.statusColor}`}>{r.status}</span>
                      </div>
                      <p className="text-xs text-[#62685e]">{`4★ • ${r.order} • ${r.date}`}</p>
                    </div>
                  </div>
                  <p className="text-[#62685e] mt-2 text-xs">{r.review}</p>
                  <div className="flex gap-4 text-xs font-medium text-[#b83d27] mt-2">
                    <button className="hover:underline">Edit</button>
                    <button className="hover:underline text-[#a14532]">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-7 ws-panel">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl text-[#24382c]">Quick Help</h2>
              <button className="px-3.5 py-1.5 text-xs font-medium rounded-full bg-[#fcfaf4] border border-[#d4d6c9] text-[#24382c] hover:bg-[#eeefe4]">Contact Support</button>
            </div>
            <div className="space-y-3">
              {helpItems.map((item, i) => (
                <div key={i} className="bg-[#eeefe4] border border-[#d4d6c9] p-4 rounded-lg">
                  <p className="font-medium text-[#24382c] text-xs">{item.title}</p>
                  <p className="text-xs text-[#62685e] mt-1">{item.content}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
