import './Post.css';
import { useEffect, useRef, useState } from 'react';
import iconLink from '../../assets/icon/new-post/iconLink.svg';
import iconClose from '../../assets/icon/new-post/iconClose.svg';
import iconLinkAdd from '../../assets/icon/new-post/iconLinkAdd.svg';
import iconUpload from '../../assets/icon/new-post/iconUpload.svg';
import iconFilePick from '../../assets/icon/new-post/iconFilePick.svg';
import { createCardDraft } from '../../api/infoPostApi';
import { getCategories } from '../../api/categoriesApi';
import { getApiErrorMessage } from '../../api/httpClient';

const sourceLinks = [
	'https://www.federalreserve.gov/newsevents/pressreleases.htm',
	'https://www.bls.gov/news.release/pdf/cpi.pdf',
	'https://www.reuters.com/markets/us/fed-speakers',
];

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ACCEPTED_EXTENSIONS = new Set(['pdf', 'png', 'jpg', 'jpeg', 'xlsx']);
const DEFAULT_AUTHOR_ID = 1;

function StepBadge({ step }) {
	return <span className="post-step-badge">{step}</span>;
}

function Post({ onDraftChange }) {
	const [draftCardId, setDraftCardId] = useState(null);
	const [coreClaim, setCoreClaim] = useState('');
	const [category, setCategory] = useState('');
	const [categoryOptions, setCategoryOptions] = useState([]);
	const [isCategoryLoading, setIsCategoryLoading] = useState(false);
	const [categoryLoadError, setCategoryLoadError] = useState('');
	const [date, setDate] = useState('');
	const [decisionCondition, setDecisionCondition] = useState('');
	const [counterEvidence, setCounterEvidence] = useState('');
	const [basisSummarize, setBasisSummarize] = useState('');
	const [links, setLinks] = useState(sourceLinks);
	const [attachedFiles, setAttachedFiles] = useState([]);
	const [uploadError, setUploadError] = useState('');
	const [draftError, setDraftError] = useState('');
	const [draftSuccessMessage, setDraftSuccessMessage] = useState('');
	const [isDraftSubmitting, setIsDraftSubmitting] = useState(false);
	const [isDragActive, setIsDragActive] = useState(false);
	const fileInputRef = useRef(null);

	const selectedCategory = categoryOptions.find((item) => item.slug === category) ?? null;
	const categoryId = selectedCategory?.id ?? null;

	useEffect(() => {
		let isMounted = true;

		const fetchCategories = async () => {
			setIsCategoryLoading(true);
			setCategoryLoadError('');

			try {
				const response = await getCategories();
				const normalizedCategories = Array.isArray(response)
					? response.filter(
						(item) =>
							typeof item?.id === 'number' &&
							typeof item?.slug === 'string' &&
							typeof item?.categoryName === 'string'
					)
					: [];

				if (!isMounted) {
					return;
				}

				setCategoryOptions(normalizedCategories);
				setCategory((prev) => {
					if (prev && normalizedCategories.some((item) => item.slug === prev)) {
						return prev;
					}

					return normalizedCategories[0]?.slug ?? '';
				});
			} catch (error) {
				if (!isMounted) {
					return;
				}

				setCategoryOptions([]);
				setCategory('');
				setCategoryLoadError(getApiErrorMessage(error));
			} finally {
				if (isMounted) {
					setIsCategoryLoading(false);
				}
			}
		};

		fetchCategories();

		return () => {
			isMounted = false;
		};
	}, []);

	useEffect(() => {
		onDraftChange?.({
			cardId: draftCardId,
			coreClaim,
				category: selectedCategory?.slug ?? category,
			categoryId,
				categoryGroup: selectedCategory?.slug ?? category,
			subCategory: '',
			topicId: null,
			date,
			decisionCondition,
			counterEvidence,
			basisSummarize,
			links,
			attachedFiles,
		});
	}, [
		onDraftChange,
		coreClaim,
		category,
		selectedCategory,
		categoryId,
		date,
		decisionCondition,
		counterEvidence,
		basisSummarize,
		links,
		attachedFiles,
		draftCardId,
	]);

	const handleLinkChange = (index, value) => {
		setLinks((prev) => prev.map((link, i) => (i === index ? value : link)));
	};

	const handleRemoveLink = (index) => {
		setLinks((prev) => prev.filter((_, i) => i !== index));
	};

	const handleAddLink = () => {
		setLinks((prev) => [...prev, '']);
	};

	const formatFileSize = (size) => {
		if (size < 1024) {
			return `${size}B`;
		}

		if (size < 1024 * 1024) {
			return `${(size / 1024).toFixed(1)}KB`;
		}

		return `${(size / (1024 * 1024)).toFixed(1)}MB`;
	};

	const openFilePicker = () => {
		fileInputRef.current?.click();
	};

	const getFileExtension = (fileName) => {
		const splitName = fileName.split('.');

		if (splitName.length < 2) {
			return '';
		}

		return splitName[splitName.length - 1].toLowerCase();
	};

	const mergeFiles = (incomingFiles) => {
		const nextFiles = [];
		const nextErrors = [];

		incomingFiles.forEach((file) => {
			const extension = getFileExtension(file.name);

			if (!ACCEPTED_EXTENSIONS.has(extension)) {
				nextErrors.push(`${file.name}: 지원하지 않는 형식입니다.`);
				return;
			}

			if (file.size > MAX_FILE_SIZE) {
				nextErrors.push(`${file.name}: 10MB를 초과했습니다.`);
				return;
			}

			nextFiles.push(file);
		});

		setAttachedFiles((prev) => {
			const existingKeys = new Set(prev.map((file) => `${file.name}-${file.size}-${file.lastModified}`));
			const uniqueNextFiles = nextFiles.filter((file) => {
				const key = `${file.name}-${file.size}-${file.lastModified}`;
				if (existingKeys.has(key)) {
					return false;
				}
				existingKeys.add(key);
				return true;
			});

			return [...prev, ...uniqueNextFiles];
		});

		setUploadError(nextErrors.join(' '));
	};

	const handleFileChange = (event) => {
		const selectedFiles = Array.from(event.target.files ?? []);
		mergeFiles(selectedFiles);

		if (event.target) {
			event.target.value = '';
		}
	};

	const handleDrop = (event) => {
		event.preventDefault();
		setIsDragActive(false);

		const droppedFiles = Array.from(event.dataTransfer.files ?? []);
		mergeFiles(droppedFiles);
	};

	const handleDragOver = (event) => {
		event.preventDefault();
		setIsDragActive(true);
	};

	const handleDragLeave = (event) => {
		event.preventDefault();
		setIsDragActive(false);
	};

	const handleUploadBoxKeyDown = (event) => {
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			openFilePicker();
		}
	};

	const handleRemoveFile = (targetFile) => {
		setAttachedFiles((prev) =>
			prev.filter(
				(file) =>
					!(
						file.name === targetFile.name &&
						file.size === targetFile.size &&
						file.lastModified === targetFile.lastModified
					)
			)
		);
	};

	const toResultDueAt = (value) => {
		if (!value) {
			return '';
		}

		return `${value}T00:00:00`;
	};

	const mapLinksToSources = () => {
		return links
			.map((link) => link.trim())
			.filter(Boolean)
			.map((url) => {
				let title = '출처 링크';

				try {
					const host = new URL(url).hostname.replace(/^www\./, '');
					title = host || title;
				} catch {
					// URL 파싱 실패 시 기본 제목을 사용합니다.
				}

				return {
					url,
					title,
				};
			});
	};

	const validateDraftPayload = (payload) => {
		if (!payload.categoryId) {
			return '카테고리를 선택해 주세요.';
		}

		if (!payload.claim.trim()) {
			return '핵심 주장을 입력해 주세요.';
		}

		if (!payload.successCondition.trim()) {
			return '정량 판정 조건을 입력해 주세요.';
		}

		if (!payload.failureCondition.trim()) {
			return '반증 조건을 입력해 주세요.';
		}

		if (!payload.evidenceSummary.trim()) {
			return '근거 요약을 입력해 주세요.';
		}

		if (!payload.resultDueAt) {
			return '결과 기한을 선택해 주세요.';
		}

		const dueAtDate = new Date(payload.resultDueAt);
		if (Number.isNaN(dueAtDate.getTime())) {
			return '결과 기한 형식이 올바르지 않습니다.';
		}

		if (dueAtDate.getTime() <= Date.now()) {
			return '결과 기한은 현재 시각 이후여야 합니다.';
		}

		if (!payload.sources.length) {
			return '출처 링크를 1개 이상 입력해 주세요.';
		}

		return '';
	};

	const handleCreateDraft = async () => {
		if (isDraftSubmitting) {
			return;
		}

		setDraftError('');
		setDraftSuccessMessage('');

		const payload = {
			authorId: DEFAULT_AUTHOR_ID,
			categoryId,
			claim: coreClaim.trim(),
			successCondition: decisionCondition.trim(),
			failureCondition: counterEvidence.trim(),
			evidenceSummary: basisSummarize.trim(),
			resultDueAt: toResultDueAt(date),
			sources: mapLinksToSources(),
		};

		const validationMessage = validateDraftPayload(payload);
		if (validationMessage) {
			setDraftError(validationMessage);
			return;
		}

		setIsDraftSubmitting(true);

		try {
			const response = await createCardDraft(payload);
			setDraftCardId(response?.id ?? null);
			setDraftSuccessMessage(`초안이 생성되었습니다. 카드 ID: ${response?.id ?? '-'}`);
		} catch (error) {
			setDraftError(getApiErrorMessage(error));
		} finally {
			setIsDraftSubmitting(false);
		}
	};

	return (
		<section className="post-form" data-node-id="74:874" aria-label="정보 카드 발행 작성 폼">
			<div className="post-row post-row-summary">
				<div className="post-row-title-wrap">
					<StepBadge step={1} />
					<h3 className="post-row-title">핵심 주장</h3>
				</div>
				<p className="post-row-hint">이 정보를 한 문장으로 요약해 주세요.</p>
				<div className="post-input-wrap">
					<input
						type="text"
						value={coreClaim}
						onChange={(e) => setCoreClaim(e.target.value)}
						placeholder="예: 미국 연준은 2026년 9월 FOMC에서 기준금리를 0.25%p 인하할 것이다."
						aria-label="핵심 주장"
					/>
				</div>
				<span className="post-char-count">{coreClaim.length} / 120</span>
			</div>

			<div className="post-row post-row-category">
				<div className="post-row-title-wrap">
					<StepBadge step={2} />
					<h3 className="post-row-title">카테고리</h3>
				</div>
				<div className="post-category-grid">
					<select
						className="post-select"
						aria-label="대분류 선택"
						value={category}
						onChange={(e) => setCategory(e.target.value)}
						disabled={isCategoryLoading || categoryOptions.length === 0}
					>
						{isCategoryLoading && <option value="">카테고리 불러오는 중...</option>}
						{!isCategoryLoading && categoryOptions.length === 0 && (
							<option value="">카테고리를 불러오지 못했습니다.</option>
						)}
						{categoryOptions.map((item) => (
							<option key={item.id} value={item.slug}>
								{item.categoryName}
							</option>
						))}
					</select>
				</div>
				{categoryLoadError && <p className="post-row-hint">카테고리 조회 실패: {categoryLoadError}</p>}
			</div>

			<div className="post-row post-row-date">
				<div className="post-row-title-wrap">
					<StepBadge step={3} />
					<h3 className="post-row-title">결과 기한</h3>
				</div>
				<p className="post-row-hint">결과를 판정할 기준 시점을 선택하세요.</p>
				<input
					className="post-date-btn"
					type="date"
					aria-label="결과 기한 선택"
					value={date}
					onChange={(e) => setDate(e.target.value)}
				/>
			</div>

			<div className="post-row post-row-textarea">
				<div className="post-row-title-wrap">
					<StepBadge step={4} />
					<h3 className="post-row-title">정량 판정 조건</h3>
				</div>
				<p className="post-row-hint">주장이 참(성공)으로 판정되는 구체적 기준을 입력하세요.</p>
				<div className="post-textarea-wrap">
					<textarea
						value={decisionCondition}
						onChange={(e) => setDecisionCondition(e.target.value)}
						placeholder="FOMC 종료 직후 발표되는 정책금리 상단이 현행(5.50%) 대비 0.25%p 낮을 경우"
						rows={2}
						aria-label="정량 판정 조건"
					/>
				</div>
				<span className="post-char-count">{decisionCondition.length} / 300</span>
			</div>

			<div className="post-row post-row-textarea">
				<div className="post-row-title-wrap">
					<StepBadge step={5} />
					<h3 className="post-row-title">반증 조건</h3>
				</div>
				<p className="post-row-hint">주장이 거짓(실패)으로 판정되는 기준을 입력하세요.</p>
				<div className="post-textarea-wrap">
					<textarea
						value={counterEvidence}
						onChange={(e) => setCounterEvidence(e.target.value)}
						placeholder="정책금리 상단이 현행과 동일하거나 0.25%p 이상 높을 경우"
						rows={2}
						aria-label="반증 조건"
					/>
				</div>
				<span className="post-char-count">{counterEvidence.length} / 300</span>
			</div>

			<div className="post-row post-row-evidence">
				<div className="post-row-title-wrap">
					<StepBadge step={6} />
					<h3 className="post-row-title">근거 요약</h3>
				</div>
				<p className="post-row-hint">핵심 근거와 논리를 간단히 요약해 주세요.</p>
				<div className="post-textarea-wrap post-textarea-wrap-lg">
					<textarea
						value={basisSummarize}
						onChange={(e) => setBasisSummarize(e.target.value)}
						placeholder="최근 인플레이션 둔화, 고용지표 둔화 조짐, 금융시장 긴축 완화 신호가 확인됩니다. 연준 위원들의 최근 발언과 점도표 변화 가능성도 인하 시그널을 지지합니다."
						rows={3}
						aria-label="근거 요약"
					/>
				</div>
				<span className="post-char-count">{basisSummarize.length} / 800</span>
			</div>

			<div className="post-row post-row-links">
				<div className="post-row-title-wrap">
					<StepBadge step={7} />
					<h3 className="post-row-title">출처 링크</h3>
				</div>
				<div className="post-link-list">
					{links.map((link, index) => (
						<div className="post-link-item" key={`link-${index}`}>
							<img src={iconLink} alt="" aria-hidden="true" />
							<input
								className="post-link-input"
								type="url"
								value={link}
								onChange={(e) => handleLinkChange(index, e.target.value)}
								placeholder="https://example.com"
								aria-label={`출처 링크 ${index + 1}`}
							/>
							<button
								className="post-icon-btn"
								type="button"
								onClick={() => handleRemoveLink(index)}
								aria-label={`링크 ${index + 1} 삭제`}
							>
								<img src={iconClose} alt="" aria-hidden="true" />
							</button>
						</div>
					))}
				</div>
				<button className="post-link-add" type="button" onClick={handleAddLink} aria-label="링크 추가">
					<img src={iconLinkAdd} alt="" aria-hidden="true" />
					<span>링크 추가</span>
				</button>
			</div>

			<div className="post-row post-row-attachment post-row-no-border">
				<div className="post-row-title-wrap">
					<StepBadge step={8} />
					<h3 className="post-row-title">첨부 자료</h3>
				</div>
				<p className="post-row-hint">차트, 표, 리포트 등 근거 자료를 업로드하세요.</p>
				<input
					ref={fileInputRef}
					className="post-file-input"
					type="file"
					multiple
					accept=".pdf,.png,.jpg,.jpeg,.xlsx"
					onChange={handleFileChange}
					aria-label="첨부 파일 선택"
				/>
				<div
					className={`post-upload-box${isDragActive ? ' is-drag-active' : ''}`}
					role="button"
					tabIndex={0}
					aria-label="첨부 파일 업로드"
					onClick={openFilePicker}
					onKeyDown={handleUploadBoxKeyDown}
					onDrop={handleDrop}
					onDragOver={handleDragOver}
					onDragLeave={handleDragLeave}
				>
					<div className="post-upload-meta">
						<img src={iconUpload} alt="" aria-hidden="true" />
						<div>
							<p>파일을 드래그하거나 클릭하여 업로드</p>
							<span>PDF, PNG, JPG, XLSX (최대 10MB)</span>
						</div>
					</div>
					<button className="post-file-btn" type="button" aria-label="파일 선택" onClick={openFilePicker}>
						<img src={iconFilePick} alt="" aria-hidden="true" />
						<span>파일 선택</span>
					</button>
				</div>
				{uploadError && <p className="post-upload-error">{uploadError}</p>}
				{attachedFiles.length > 0 && (
					<ul className="post-file-list" aria-label="업로드된 파일 목록">
						{attachedFiles.map((file) => {
							const key = `${file.name}-${file.size}-${file.lastModified}`;

							return (
								<li className="post-file-list-item" key={key}>
									<div className="post-file-list-meta">
										<span className="post-file-name">{file.name}</span>
										<span className="post-file-size">{formatFileSize(file.size)}</span>
									</div>
									<button
										className="post-icon-btn"
										type="button"
										onClick={() => handleRemoveFile(file)}
										aria-label={`${file.name} 삭제`}
									>
										<img src={iconClose} alt="" aria-hidden="true" />
									</button>
								</li>
							);
						})}
					</ul>
				)}
				<div className="post-draft-actions">
					<button
						className="post-draft-submit-btn"
						type="button"
						onClick={handleCreateDraft}
						disabled={isDraftSubmitting}
					>
						{isDraftSubmitting ? '초안 생성 중...' : '초안 저장'}
					</button>
				</div>
				{draftError && <p className="post-draft-message post-draft-message-error">{draftError}</p>}
				{draftSuccessMessage && <p className="post-draft-message post-draft-message-success">{draftSuccessMessage}</p>}
			</div>
		</section>
	);
}

export default Post;
