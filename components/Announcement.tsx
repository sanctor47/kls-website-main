import { ArrowUpRight } from "lucide-react";

const Announcement = () => {
    return (
        <div className="announcement">
            <span>Alexandria, Egypt</span>
            <span className="announcement-dot" />
            <span>Educating generations since 1959</span>
            <a href="#admissions">
                Admissions enquiries <ArrowUpRight size={13} />
            </a>
        </div>
    )
}

export default Announcement