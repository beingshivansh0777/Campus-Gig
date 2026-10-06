function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-ink mb-4">
        Terms of Service
      </h1>

      <p className="font-body text-sm text-muted leading-relaxed mb-6">
        <strong>Last Updated:</strong> [October 6, 2026]
      </p>

      <div className="space-y-8 font-body text-sm text-muted leading-relaxed">
        {/* 1. Introduction */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            1. Introduction and Acceptance
          </h2>

          <p>
            Welcome to Campus-GIG. These Terms of Service ("Terms") govern your
            access to and use of the Campus-GIG website, applications, services,
            and related features (collectively, the "Platform").
          </p>

          <p className="mt-3">
            Campus-GIG provides an online platform that allows clients and
            giggers (freelancers or service providers) to discover each other,
            communicate, create and manage projects, exchange deliverables,
            provide reviews, and facilitate project-related transactions.
          </p>

          <p className="mt-3">
            By creating an account, accessing, or using Campus-GIG, you agree to
            be bound by these Terms and our Privacy Policy. If you do not agree
            with these Terms, you must not use the Platform.
          </p>
        </section>

        {/* 2. Accounts */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            2. User Accounts
          </h2>

          <p>
            Certain Campus-GIG features require you to create an account. You
            agree to provide accurate, current, and complete information during
            registration and to keep your information updated.
          </p>

          <p className="mt-3">
            You are responsible for maintaining the confidentiality of your
            login credentials and for activities performed through your account.
          </p>

          <p className="mt-3">
            You must not share, sell, transfer, or provide unauthorized access
            to your account. If you believe your account has been compromised,
            you should notify Campus-GIG promptly.
          </p>
        </section>

        {/* 3. User Roles */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">3. User Roles</h2>

          <h3 className="font-semibold text-ink mt-4 mb-2">3.1 Clients</h3>

          <p>
            Clients may use Campus-GIG to discover services, communicate with
            giggers, create or request projects, review deliverables, and
            participate in applicable payment and completion processes.
          </p>

          <h3 className="font-semibold text-ink mt-5 mb-2">3.2 Giggers</h3>

          <p>
            Giggers may offer services, submit proposals or applications, accept
            projects, communicate with clients, submit deliverables, provide
            final reports, and receive payment subject to applicable Platform
            policies.
          </p>

          <h3 className="font-semibold text-ink mt-5 mb-2">
            3.3 Campus-GIG Administrators
          </h3>

          <p>
            Campus-GIG administrators may moderate content, investigate reports,
            manage users, review disputes, enforce Platform rules, and perform
            other administrative functions necessary to operate the Platform.
          </p>
        </section>

        {/* 4. Platform Role */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            4. Role of Campus-GIG
          </h2>

          <p>
            Campus-GIG operates as an online intermediary platform intended to
            facilitate interactions and transactions between users.
          </p>

          <p className="mt-3">
            Unless expressly stated otherwise, Campus-GIG is not the direct
            provider of services offered by giggers and is not automatically a
            party to agreements between clients and giggers.
          </p>

          <p className="mt-3">
            Campus-GIG may provide tools for communication, project management,
            payment facilitation, reporting, moderation, and dispute handling,
            but users remain responsible for the commitments they make to one
            another.
          </p>
        </section>

        {/* 5. Gigs and Projects */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            5. Gigs, Services, and Projects
          </h2>

          <p>
            Users must provide accurate and sufficiently detailed information
            when creating or participating in a gig or project.
          </p>

          <p className="mt-3">
            Giggers are responsible for accurately representing their skills,
            experience, availability, pricing, and ability to complete the
            requested work.
          </p>

          <p className="mt-3">
            Clients are responsible for providing accurate requirements,
            relevant materials, timely feedback, and information reasonably
            necessary for completion of a project.
          </p>
        </section>

        {/* 6. Project Completion */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            6. Project Completion and Final Reports
          </h2>

          <p>
            When a gigger considers a project complete, the gigger may submit
            the applicable final deliverables and final project report through
            Campus-GIG.
          </p>

          <p className="mt-3">
            The client may review the submitted work and, depending on the
            available project workflow, may:
          </p>

          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Approve the submitted work</li>
            <li>Request reasonable changes</li>
            <li>Raise a dispute or report an issue</li>
          </ul>

          <p className="mt-3">
            A request for changes should be reasonably related to the agreed
            project requirements. Users must not use change requests to
            unreasonably expand the original scope of work without agreement
            from the other party.
          </p>
        </section>

        {/* 7. Payments */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            7. Payments and Platform Fees
          </h2>

          <p>
            Campus-GIG may facilitate payments between clients and giggers
            through third-party payment service providers.
          </p>

          <p className="mt-3">
            Payment processing may be subject to the terms, conditions, fees,
            verification requirements, and policies of the applicable payment
            provider.
          </p>

          <p className="mt-3">
            Campus-GIG may charge service, platform, transaction, or other
            applicable fees. Any applicable fee should be displayed or
            communicated before the relevant transaction where reasonably
            practicable.
          </p>

          <p className="mt-3">
            A payment may be subject to verification, fraud checks, dispute
            review, refunds, or other processing requirements.
          </p>

          <p className="mt-3">
            Campus-GIG does not guarantee that every payment transaction will
            succeed, and payment processing may be affected by third-party
            providers, banking systems, technical failures, or applicable legal
            requirements.
          </p>
        </section>

        {/* 8. Cancellation and Refunds */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            8. Cancellations and Refunds
          </h2>

          <p>
            Project cancellations and refunds may be subject to the applicable
            project terms, payment status, stage of completion, and Campus-GIG
            refund or cancellation policies.
          </p>

          <p className="mt-3">
            Where appropriate, Campus-GIG may review disputes between users and
            determine an appropriate action based on available information,
            Platform records, applicable policies, and the circumstances of the
            case.
          </p>

          <p className="mt-3">
            Campus-GIG does not guarantee a refund in every situation.
          </p>
        </section>

        {/* 9. User Content */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            9. User Content
          </h2>

          <p>
            Users may submit content to Campus-GIG, including profile
            information, gig descriptions, portfolio materials, messages,
            reviews, images, documents, project files, and other materials
            ("User Content").
          </p>

          <p className="mt-3">
            You retain ownership of User Content that you own. However, by
            submitting User Content, you grant Campus-GIG a limited,
            non-exclusive, worldwide license to host, store, reproduce, process,
            display, and transmit that content as reasonably necessary to
            operate, secure, moderate, and provide the Platform.
          </p>

          <p className="mt-3">
            You are responsible for ensuring that you have the necessary rights
            and permissions to submit your User Content.
          </p>
        </section>

        {/* 10. Intellectual Property */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            10. Intellectual Property
          </h2>

          <p>
            Campus-GIG and its original software, interface, branding, logos,
            designs, text, graphics, and other Platform materials are owned by
            or licensed to Campus-GIG and are protected by applicable
            intellectual-property laws.
          </p>

          <p className="mt-3">
            Except as expressly permitted, you may not copy, reproduce, modify,
            distribute, sell, reverse engineer, scrape, or create derivative
            works from Campus-GIG's proprietary Platform materials.
          </p>

          <h3 className="font-semibold text-ink mt-5 mb-2">
            Project Deliverables
          </h3>

          <p>
            Ownership or licensing of work delivered by a gigger to a client
            depends on the agreement between the parties and any applicable
            project terms. Unless otherwise agreed, users should clearly
            establish ownership, licensing, usage rights, and third-party asset
            restrictions before beginning a project.
          </p>

          <p className="mt-3">
            Payment for a project does not automatically transfer intellectual
            property rights unless such transfer is agreed or otherwise required
            under applicable law.
          </p>
        </section>

        {/* 11. Reviews */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            11. Reviews and Ratings
          </h2>

          <p>
            Users may be able to submit reviews and ratings based on genuine
            experiences with other users or completed projects.
          </p>

          <p className="mt-3">Reviews must not:</p>

          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Be knowingly false or misleading</li>
            <li>Contain threats or harassment</li>
            <li>Be created through fraudulent accounts</li>
            <li>Be manipulated in exchange for money or other benefits</li>
            <li>Contain unlawful or abusive material</li>
          </ul>

          <p className="mt-3">
            Campus-GIG may remove, restrict, or modify access to reviews that
            violate these Terms or applicable policies.
          </p>
        </section>

        {/* 12. Communication */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            12. Communication and Messaging
          </h2>

          <p>
            Users may communicate through Campus-GIG's available messaging and
            communication features.
          </p>

          <p className="mt-3">
            Communication features must not be used for spam, harassment,
            threats, fraud, malware distribution, unauthorized advertising,
            illegal activities, or attempts to bypass Platform security or
            payment systems.
          </p>

          <p className="mt-3">
            Campus-GIG may process communications where reasonably necessary for
            security, moderation, abuse prevention, technical support, dispute
            resolution, or legal compliance, subject to the Privacy Policy and
            applicable law.
          </p>
        </section>

        {/* 13. Prohibited Activities */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            13. Prohibited Activities
          </h2>

          <p>You must not use Campus-GIG to:</p>

          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Break or facilitate the violation of applicable laws</li>
            <li>Commit fraud, scams, or financial deception</li>
            <li>Impersonate another person or organization</li>
            <li>Create fake or misleading accounts</li>
            <li>Harass, threaten, abuse, or intimidate other users</li>
            <li>Distribute malware or malicious software</li>
            <li>Attempt unauthorized access to accounts or systems</li>
            <li>Scrape or collect Platform data without authorization</li>
            <li>Manipulate reviews, ratings, or Platform activity</li>
            <li>Infringe intellectual-property or other legal rights</li>
            <li>Upload unlawful or harmful content</li>
            <li>
              Use the Platform for academic cheating or dishonest academic work
            </li>
            <li>
              Attempt to bypass applicable Platform fees or payment controls
            </li>
            <li>Interfere with the operation or security of the Platform</li>
            <li>
              Use the Platform to facilitate prohibited or illegal services
            </li>
          </ul>
        </section>

        {/* 14. Reporting and Moderation */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            14. Reporting and Moderation
          </h2>

          <p>
            Campus-GIG may provide tools for users to report accounts, gigs,
            messages, reviews, projects, or other content that may violate these
            Terms or applicable law.
          </p>

          <p className="mt-3">
            Campus-GIG may investigate reports and take actions it considers
            appropriate, including removing content, restricting features,
            requesting additional information, suspending accounts, or
            terminating accounts.
          </p>

          <p className="mt-3">
            Campus-GIG does not guarantee that every violation will be detected
            or prevented.
          </p>
        </section>

        {/* 15. Account Suspension */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            15. Account Suspension and Termination
          </h2>

          <p>
            Campus-GIG may suspend, restrict, or terminate an account where we
            reasonably believe that the user:
          </p>

          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Violated these Terms or applicable policies</li>
            <li>Engaged in fraudulent or abusive behavior</li>
            <li>Created security or safety risks</li>
            <li>Provided materially false information</li>
            <li>Misused payment or Platform systems</li>
            <li>Repeatedly violated user or community rules</li>
            <li>Engaged in illegal activities</li>
          </ul>

          <p className="mt-3">
            Where appropriate and legally permitted, Campus-GIG may provide
            notice or an opportunity to resolve the issue before termination.
          </p>

          <p className="mt-3">
            Certain provisions of these Terms may continue to apply after
            termination where their nature requires continued application.
          </p>
        </section>

        {/* 16. Third Party Services */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            16. Third-Party Services
          </h2>

          <p>
            Campus-GIG may rely on third-party services for payment processing,
            authentication, email delivery, cloud hosting, storage, AI
            functionality, analytics, security, and other infrastructure.
          </p>

          <p className="mt-3">
            Third-party services may have their own terms and policies. Campus-
            GIG is not responsible for third-party services that it does not
            control.
          </p>
        </section>

        {/* 17. Indemnification */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            17. Indemnification
          </h2>

          <p>
            To the extent permitted by applicable law, you agree to indemnify
            and hold harmless Campus-GIG and its operators, affiliates,
            employees, and service providers from claims, losses, liabilities,
            damages, and reasonable expenses arising from your:
          </p>

          <ul className="list-disc pl-6 mt-2 space-y-1">
            <li>Violation of these Terms</li>
            <li>Misuse of the Platform</li>
            <li>Violation of another person's rights</li>
            <li>Illegal or unauthorized activities</li>
            <li>User Content that infringes third-party rights</li>
          </ul>
        </section>

        {/* 18. Contact */}
        <section>
          <h2 className="text-xl font-semibold text-ink mb-3">
            18. Contact Us
          </h2>

          <p>
            If you have questions regarding these Terms, Platform rules,
            transactions, or legal matters, you can contact Campus-GIG using the
            information below.
          </p>

          <div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
            <p>
              <strong className="text-ink">Campus-GIG</strong>
            </p>

            <p className="mt-1">
              General Support:{" "}
              <a
                href="mailto:campus-gig@gmail.com"
                className="text-red-500 hover:underline"
              >
                campus-gig@gmail.com
              </a>
            </p>

            <p className="mt-1">
              Legal Entity: <a className="text-red-500">[Campus-Gig]</a>
            </p>
          </div>
        </section>

        <p className="pt-4 text-xs text-faint">
          These Terms are provided as a product/legal-policy draft and should be
          reviewed by qualified legal counsel before production use.
        </p>
      </div>
    </div>
  );
}

export default TermsPage;
